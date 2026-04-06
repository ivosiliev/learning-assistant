import { getStripeSync, getUncachableStripeClient } from './stripeClient';
import { db, profilesTable } from '@workspace/db';
import { eq } from 'drizzle-orm';
import { logger } from './lib/logger';

export class WebhookHandlers {
  static async processWebhook(payload: Buffer, signature: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        'STRIPE WEBHOOK ERROR: Payload must be a Buffer. ' +
        'Received type: ' + typeof payload + '. ' +
        'This usually means express.json() parsed the body before reaching this handler. ' +
        'FIX: Ensure webhook route is registered BEFORE app.use(express.json()).'
      );
    }

    const sync = await getStripeSync();
    await sync.processWebhook(payload, signature);

    const event = JSON.parse(payload.toString());
    await WebhookHandlers.handleSubscriptionSync(event);
  }

  static async handleSubscriptionSync(event: any): Promise<void> {
    const relevantEvents = [
      'customer.subscription.created',
      'customer.subscription.updated',
      'customer.subscription.deleted',
      'checkout.session.completed',
    ];

    if (!relevantEvents.includes(event.type)) return;

    try {
      if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        if (session.mode !== 'subscription' || !session.subscription) return;

        const userId = session.metadata?.userId;
        if (!userId) {
          logger.warn({ sessionId: session.id }, 'Checkout completed without userId metadata');
          return;
        }

        const stripe = await getUncachableStripeClient();
        const sub = await stripe.subscriptions.retrieve(session.subscription);
        const product = await stripe.products.retrieve(sub.items.data[0].price.product as string);
        const plan = product.metadata?.plan || 'plus';
        const expiresAt = new Date(sub.current_period_end * 1000);

        await db
          .insert(profilesTable)
          .values({
            userId,
            plan,
            planExpiresAt: expiresAt,
            stripeCustomerId: session.customer,
            stripeSubscriptionId: sub.id,
          })
          .onConflictDoUpdate({
            target: profilesTable.userId,
            set: {
              plan,
              planExpiresAt: expiresAt,
              stripeCustomerId: session.customer,
              stripeSubscriptionId: sub.id,
            },
          });

        logger.info({ userId, plan, subscriptionId: sub.id }, 'Plan updated via checkout.session.completed');
        return;
      }

      const subscription = event.data.object;
      const customerId = subscription.customer;

      const [profile] = await db
        .select()
        .from(profilesTable)
        .where(eq(profilesTable.stripeCustomerId, customerId));

      if (!profile) {
        logger.warn({ customerId }, 'No profile found for Stripe customer');
        return;
      }

      if (event.type === 'customer.subscription.deleted') {
        await db
          .update(profilesTable)
          .set({ plan: 'free', planExpiresAt: null, stripeSubscriptionId: null })
          .where(eq(profilesTable.stripeCustomerId, customerId));

        logger.info({ userId: profile.userId }, 'Plan downgraded to free (subscription deleted)');
        return;
      }

      if (subscription.status === 'active') {
        const stripe = await getUncachableStripeClient();
        const product = await stripe.products.retrieve(
          subscription.items.data[0].price.product as string
        );
        const plan = product.metadata?.plan || 'plus';
        const expiresAt = new Date(subscription.current_period_end * 1000);

        await db
          .update(profilesTable)
          .set({
            plan,
            planExpiresAt: expiresAt,
            stripeSubscriptionId: subscription.id,
          })
          .where(eq(profilesTable.stripeCustomerId, customerId));

        logger.info({ userId: profile.userId, plan, subscriptionId: subscription.id }, 'Plan updated via subscription event');
      } else if (['canceled', 'unpaid', 'past_due'].includes(subscription.status)) {
        await db
          .update(profilesTable)
          .set({ plan: 'free', planExpiresAt: null, stripeSubscriptionId: null })
          .where(eq(profilesTable.stripeCustomerId, customerId));

        logger.info({ userId: profile.userId, status: subscription.status }, 'Plan downgraded due to subscription status');
      }
    } catch (err) {
      logger.error({ err, eventType: event.type }, 'Error handling subscription sync from webhook');
    }
  }
}
