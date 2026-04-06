import { Router, type IRouter } from "express";
import { db, profilesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

export const PLAN_LIMITS = {
  free: { messagesPerDay: 10, testsPerWeek: 5, studyBooks: false },
  plus: { messagesPerDay: 30, testsPerWeek: 10, studyBooks: true },
  ultra: { messagesPerDay: Infinity, testsPerWeek: Infinity, studyBooks: true },
} as const;

export type PlanType = keyof typeof PLAN_LIMITS;

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

function getWeekString() {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().slice(0, 10);
}

export function getActivePlan(profile: { plan: string; planExpiresAt: Date | null } | undefined): PlanType {
  if (!profile) return "free";
  const plan = profile.plan as PlanType;
  if (plan === "free") return "free";
  if (!profile.planExpiresAt) return "free";
  if (new Date(profile.planExpiresAt) < new Date()) return "free";
  return plan;
}

export async function checkMessageLimit(userId: string): Promise<{ allowed: boolean; used: number; limit: number; plan: PlanType }> {
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, userId));
  const plan = getActivePlan(profile);
  const limits = PLAN_LIMITS[plan];
  const today = getTodayString();

  if (limits.messagesPerDay === Infinity) {
    return { allowed: true, used: profile?.dailyMessageCount ?? 0, limit: -1, plan };
  }

  let used = profile?.dailyMessageCount ?? 0;
  if (profile?.dailyMessageDate !== today) {
    used = 0;
  }

  return { allowed: used < limits.messagesPerDay, used, limit: limits.messagesPerDay, plan };
}

export async function incrementMessageCount(userId: string): Promise<void> {
  const today = getTodayString();
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, userId));

  if (!profile) {
    await db.insert(profilesTable).values({ userId, dailyMessageCount: 1, dailyMessageDate: today }).onConflictDoUpdate({
      target: profilesTable.userId,
      set: { dailyMessageCount: 1, dailyMessageDate: today },
    });
    return;
  }

  const newCount = profile.dailyMessageDate === today ? (profile.dailyMessageCount ?? 0) + 1 : 1;
  await db.update(profilesTable).set({ dailyMessageCount: newCount, dailyMessageDate: today }).where(eq(profilesTable.userId, userId));
}

export async function checkTestLimit(userId: string): Promise<{ allowed: boolean; used: number; limit: number; plan: PlanType }> {
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, userId));
  const plan = getActivePlan(profile);
  const limits = PLAN_LIMITS[plan];
  const week = getWeekString();

  if (limits.testsPerWeek === Infinity) {
    return { allowed: true, used: profile?.weeklyTestCount ?? 0, limit: -1, plan };
  }

  let used = profile?.weeklyTestCount ?? 0;
  if (profile?.weeklyTestDate !== week) {
    used = 0;
  }

  return { allowed: used < limits.testsPerWeek, used, limit: limits.testsPerWeek, plan };
}

export async function incrementTestCount(userId: string): Promise<void> {
  const week = getWeekString();
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, userId));

  if (!profile) {
    await db.insert(profilesTable).values({ userId, weeklyTestCount: 1, weeklyTestDate: week }).onConflictDoUpdate({
      target: profilesTable.userId,
      set: { weeklyTestCount: 1, weeklyTestDate: week },
    });
    return;
  }

  const newCount = profile.weeklyTestDate === week ? (profile.weeklyTestCount ?? 0) + 1 : 1;
  await db.update(profilesTable).set({ weeklyTestCount: newCount, weeklyTestDate: week }).where(eq(profilesTable.userId, userId));
}

router.get("/subscription", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, req.user.id));
  const plan = getActivePlan(profile);
  const limits = PLAN_LIMITS[plan];
  const today = getTodayString();
  const week = getWeekString();

  let messagesUsed = profile?.dailyMessageCount ?? 0;
  if (profile?.dailyMessageDate !== today) messagesUsed = 0;

  let testsUsed = profile?.weeklyTestCount ?? 0;
  if (profile?.weeklyTestDate !== week) testsUsed = 0;

  res.json({
    plan,
    planExpiresAt: profile?.planExpiresAt ?? null,
    messagesUsed,
    messagesLimit: limits.messagesPerDay === Infinity ? -1 : limits.messagesPerDay,
    testsUsed,
    testsLimit: limits.testsPerWeek === Infinity ? -1 : limits.testsPerWeek,
    studyBooksAccess: limits.studyBooks,
  });
});

router.post("/subscription", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const { plan } = req.body;
  if (!plan || !["free", "plus", "ultra"].includes(plan)) {
    res.status(400).json({ error: "Invalid plan. Must be free, plus, or ultra." });
    return;
  }

  const expiresAt = plan === "free" ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await db
    .insert(profilesTable)
    .values({ userId: req.user.id, plan, planExpiresAt: expiresAt })
    .onConflictDoUpdate({
      target: profilesTable.userId,
      set: { plan, planExpiresAt: expiresAt },
    });

  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, req.user.id));
  const activePlan = getActivePlan(profile);
  const limits = PLAN_LIMITS[activePlan];

  res.json({
    plan: activePlan,
    planExpiresAt: profile?.planExpiresAt ?? null,
    studyBooksAccess: limits.studyBooks,
  });
});

export default router;
