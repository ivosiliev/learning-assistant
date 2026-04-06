import { Router, type Request, type Response } from "express";
import { db, coinTransactionsTable, profilesTable } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";

const router = Router();

export async function awardCoins(userId: string, amount: number, reason: string, type: string): Promise<number> {
  await db.insert(coinTransactionsTable).values({
    userId,
    amount,
    reason,
    type,
  });

  const [updated] = await db
    .update(profilesTable)
    .set({ coins: sql`${profilesTable.coins} + ${amount}` })
    .where(eq(profilesTable.userId, userId))
    .returning({ coins: profilesTable.coins });

  return updated?.coins ?? 0;
}

export async function getCoinBalance(userId: string): Promise<number> {
  const [profile] = await db
    .select({ coins: profilesTable.coins })
    .from(profilesTable)
    .where(eq(profilesTable.userId, userId));
  return profile?.coins ?? 0;
}

router.get("/coins", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const balance = await getCoinBalance(userId);

  const transactions = await db
    .select()
    .from(coinTransactionsTable)
    .where(eq(coinTransactionsTable.userId, userId))
    .orderBy(desc(coinTransactionsTable.createdAt))
    .limit(50);

  res.json({ balance, transactions });
});

export default router;
