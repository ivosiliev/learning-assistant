import { Router, type IRouter } from "express";
import { db, profilesTable, usersTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { getUncachableStripeClient, getStripePublishableKey } from "../stripeClient";

const router: IRouter = Router();

async function ensureStripeCustomer(userId: string, email: string): Promise<string> {
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, userId));

  if (profile?.stripeCustomerId) {
    return profile.stripeCustomerId;
  }

  const stripe = await getUncachableStripeClient();
  const customer = await stripe.customers.create({
    email,
    metadata: { userId },
  });

  await db
    .insert(profilesTable)
    .values({ userId, stripeCustomerId: customer.id })
    .onConflictDoUpdate({
      target: profilesTable.userId,
      set: { stripeCustomerId: customer.id },
    });

  return customer.id;
}

router.get("/stripe/publishable-key", async (_req, res) => {
  try {
    const key = await getStripePublishableKey();
    res.json({ publishableKey: key });
  } catch (err) {
    res.status(500).json({ error: "Failed to get Stripe key" });
  }
});

router.get("/stripe/products", async (_req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT
        p.id as product_id,
        p.name as product_name,
        p.description as product_description,
        p.metadata as product_metadata,
        pr.id as price_id,
        pr.unit_amount,
        pr.currency,
        pr.recurring->>'interval' as recurring_interval
      FROM stripe.products p
      JOIN stripe.prices pr ON pr.product = p.id
      WHERE p.active = true AND pr.active = true
      ORDER BY pr.unit_amount ASC
    `);
    res.json(result.rows);
  } catch (err: any) {
    if (err.message?.includes('relation "stripe.products" does not exist')) {
      res.json([]);
      return;
    }
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.post("/stripe/create-checkout", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const { priceId } = req.body;
  if (!priceId) {
    res.status(400).json({ error: "priceId is required" });
    return;
  }

  try {
    const validPrices = await db.execute(sql`
      SELECT pr.id as price_id, p.metadata as product_metadata
      FROM stripe.prices pr
      JOIN stripe.products p ON pr.product = p.id
      WHERE pr.active = true AND p.active = true
        AND (p.metadata->>'plan' = 'plus' OR p.metadata->>'plan' = 'ultra')
    `);
    const validPriceIds = (validPrices.rows as any[]).map((r: any) => r.price_id);

    if (!validPriceIds.includes(priceId)) {
      res.status(400).json({ error: "Invalid price" });
      return;
    }

    const customerId = await ensureStripeCustomer(req.user.id, req.user.email || "");
    const stripe = await getUncachableStripeClient();

    const baseUrl = process.env.REPLIT_DOMAINS
      ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
      : `http://localhost:${process.env.PORT || 8080}`;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      success_url: `${baseUrl}/pricing?success=true`,
      cancel_url: `${baseUrl}/pricing?canceled=true`,
      metadata: { userId: req.user.id },
    });

    res.json({ url: session.url });
  } catch (err: any) {
    req.log.error({ err }, "Stripe checkout error");
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

router.post("/stripe/create-portal", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, req.user.id));
    if (!profile?.stripeCustomerId) {
      res.status(400).json({ error: "No Stripe customer found" });
      return;
    }

    const stripe = await getUncachableStripeClient();
    const baseUrl = process.env.REPLIT_DOMAINS
      ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
      : `http://localhost:${process.env.PORT || 8080}`;

    const session = await stripe.billingPortal.sessions.create({
      customer: profile.stripeCustomerId,
      return_url: `${baseUrl}/pricing`,
    });

    res.json({ url: session.url });
  } catch (err: any) {
    req.log.error({ err }, "Stripe portal error");
    res.status(500).json({ error: "Failed to create portal session" });
  }
});

router.post("/stripe/sync-subscription", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, req.user.id));
    if (!profile?.stripeCustomerId) {
      res.json({ plan: "free", synced: true });
      return;
    }

    const stripe = await getUncachableStripeClient();
    const subscriptions = await stripe.subscriptions.list({
      customer: profile.stripeCustomerId,
      status: "active",
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      await db.update(profilesTable).set({
        plan: "free",
        planExpiresAt: null,
        stripeSubscriptionId: null,
      }).where(eq(profilesTable.userId, req.user.id));
      res.json({ plan: "free", synced: true });
      return;
    }

    const sub = subscriptions.data[0];
    const product = await stripe.products.retrieve(sub.items.data[0].price.product as string);
    const planFromMetadata = (product.metadata?.plan as string) || "plus";
    const expiresAt = new Date(sub.current_period_end * 1000);

    await db.update(profilesTable).set({
      plan: planFromMetadata,
      planExpiresAt: expiresAt,
      stripeSubscriptionId: sub.id,
    }).where(eq(profilesTable.userId, req.user.id));

    res.json({ plan: planFromMetadata, expiresAt, synced: true });
  } catch (err: any) {
    req.log.error({ err }, "Stripe sync error");
    res.status(500).json({ error: "Failed to sync subscription" });
  }
});

export default router;
