import { Router, type Request, type Response } from "express";
import { db, shopItemsTable, shopPurchasesTable, profilesTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

router.get("/shop/items", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const items = await db
    .select()
    .from(shopItemsTable)
    .where(eq(shopItemsTable.active, true));

  const purchases = await db
    .select({ itemId: shopPurchasesTable.itemId })
    .from(shopPurchasesTable)
    .where(eq(shopPurchasesTable.userId, userId));

  const purchasedIds = new Set(purchases.map(p => p.itemId));

  const [profile] = await db
    .select({ coins: profilesTable.coins })
    .from(profilesTable)
    .where(eq(profilesTable.userId, userId));

  res.json({
    balance: profile?.coins ?? 0,
    items: items.map(item => ({
      ...item,
      owned: purchasedIds.has(item.id),
    })),
  });
});

router.post("/shop/purchase", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const { itemId } = req.body;
  if (!itemId) {
    res.status(400).json({ error: "Item ID required" });
    return;
  }

  const [item] = await db
    .select()
    .from(shopItemsTable)
    .where(and(eq(shopItemsTable.id, itemId), eq(shopItemsTable.active, true)));

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const [existing] = await db
    .select()
    .from(shopPurchasesTable)
    .where(and(eq(shopPurchasesTable.userId, userId), eq(shopPurchasesTable.itemId, itemId)));

  if (existing && item.category !== "credits") {
    res.status(400).json({ error: "Already owned" });
    return;
  }

  const [profile] = await db
    .select({ coins: profilesTable.coins })
    .from(profilesTable)
    .where(eq(profilesTable.userId, userId));

  if (!profile || profile.coins < item.cost) {
    res.status(400).json({ error: "Not enough coins" });
    return;
  }

  await db.insert(shopPurchasesTable).values({
    userId,
    itemId,
    cost: item.cost,
  });

  const [updated] = await db
    .update(profilesTable)
    .set({ coins: sql`${profilesTable.coins} - ${item.cost}` })
    .where(eq(profilesTable.userId, userId))
    .returning({ coins: profilesTable.coins });

  if (item.category === "credits") {
    const bonusMessages = item.metadata ? parseInt(item.metadata) : 5;
    await db
      .update(profilesTable)
      .set({ dailyMessageCount: sql`GREATEST(0, ${profilesTable.dailyMessageCount} - ${bonusMessages})` })
      .where(eq(profilesTable.userId, userId));
  }

  res.json({
    success: true,
    balance: updated?.coins ?? 0,
    item: { ...item, owned: true },
  });
});

export default router;
