import { integer, pgTable, text, timestamp, varchar, serial, boolean } from "drizzle-orm/pg-core";
import { usersTable } from "./auth";

export const coinTransactionsTable = pgTable("coin_transactions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  amount: integer("amount").notNull(),
  reason: text("reason").notNull(),
  type: varchar("type", { length: 30 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const shopItemsTable = pgTable("shop_items", {
  id: serial("id").primaryKey(),
  itemKey: varchar("item_key", { length: 50 }).notNull().unique(),
  category: varchar("category", { length: 30 }).notNull(),
  cost: integer("cost").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 50 }),
  metadata: text("metadata"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const shopPurchasesTable = pgTable("shop_purchases", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  itemId: integer("item_id").notNull().references(() => shopItemsTable.id),
  cost: integer("cost").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const escapeRoomsTable = pgTable("escape_rooms", {
  id: serial("id").primaryKey(),
  roomKey: varchar("room_key", { length: 50 }).notNull().unique(),
  subject: varchar("subject", { length: 30 }).notNull(),
  gradeMin: integer("grade_min").notNull().default(1),
  gradeMax: integer("grade_max").notNull().default(12),
  difficulty: varchar("difficulty", { length: 20 }).notNull().default("medium"),
  name: text("name").notNull(),
  description: text("description").notNull(),
  theme: varchar("theme", { length: 50 }).notNull(),
  puzzleCount: integer("puzzle_count").notNull().default(5),
  coinReward: integer("coin_reward").notNull().default(50),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const escapeRoomSessionsTable = pgTable("escape_room_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  roomId: integer("room_id").notNull().references(() => escapeRoomsTable.id),
  currentPuzzle: integer("current_puzzle").notNull().default(0),
  puzzlesCorrect: integer("puzzles_correct").notNull().default(0),
  totalPuzzles: integer("total_puzzles").notNull(),
  completed: boolean("completed").notNull().default(false),
  coinsEarned: integer("coins_earned").notNull().default(0),
  puzzleData: text("puzzle_data"),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export type CoinTransaction = typeof coinTransactionsTable.$inferSelect;
export type ShopItem = typeof shopItemsTable.$inferSelect;
export type ShopPurchase = typeof shopPurchasesTable.$inferSelect;
export type EscapeRoom = typeof escapeRoomsTable.$inferSelect;
export type EscapeRoomSession = typeof escapeRoomSessionsTable.$inferSelect;
