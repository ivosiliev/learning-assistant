import { Router, type IRouter } from "express";
import { db, profilesTable, usersTable } from "@workspace/db";
import { UpdateProfileBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";
import { getActivePlan } from "./subscription";

const router: IRouter = Router();

router.get("/profile", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const user = req.user;
  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, user.id));
  res.json({
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    profileImageUrl: user.profileImageUrl,
    grade: profile?.grade ?? null,
    avatarColor: profile?.avatarColor ?? "#6366f1",
    plan: getActivePlan(profile),
  });
});

router.put("/profile", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const parsed = UpdateProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const user = req.user;
  const { grade, avatarColor } = parsed.data;

  await db
    .insert(profilesTable)
    .values({ userId: user.id, grade, avatarColor })
    .onConflictDoUpdate({
      target: profilesTable.userId,
      set: {
        ...(grade !== undefined ? { grade } : {}),
        ...(avatarColor !== undefined ? { avatarColor } : {}),
      },
    });

  const [profile] = await db.select().from(profilesTable).where(eq(profilesTable.userId, user.id));
  res.json({
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    profileImageUrl: user.profileImageUrl,
    grade: profile?.grade ?? null,
    avatarColor: profile?.avatarColor ?? "#6366f1",
  });
});

export default router;
