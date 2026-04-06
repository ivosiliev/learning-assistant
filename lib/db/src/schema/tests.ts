import { boolean, integer, jsonb, pgTable, real, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./auth";

export const testSessionsTable = pgTable("test_sessions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  topic: text("topic").notNull(),
  subject: varchar("subject", { length: 50 }),
  grade: integer("grade"),
  score: real("score"),
  examType: varchar("exam_type", { length: 30 }).default("general"),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const testQuestionsTable = pgTable("test_questions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  testSessionId: integer("test_session_id").notNull().references(() => testSessionsTable.id, { onDelete: "cascade" }),
  question: text("question").notNull(),
  questionType: varchar("question_type", { length: 30 }).notNull().default("multiple_choice"),
  options: jsonb("options").$type<string[]>(),
  correctAnswer: text("correct_answer").notNull(),
  userAnswer: text("user_answer"),
  feedback: text("feedback"),
  isCorrect: boolean("is_correct"),
  pointsMax: integer("points_max"),
  pointsEarned: real("points_earned"),
  taskNumber: integer("task_number"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertTestSessionSchema = createInsertSchema(testSessionsTable);
export type InsertTestSession = z.infer<typeof insertTestSessionSchema>;
export type TestSession = typeof testSessionsTable.$inferSelect;

export const insertTestQuestionSchema = createInsertSchema(testQuestionsTable);
export type InsertTestQuestion = z.infer<typeof insertTestQuestionSchema>;
export type TestQuestion = typeof testQuestionsTable.$inferSelect;
