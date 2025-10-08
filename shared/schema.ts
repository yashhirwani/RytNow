import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  interests: text("interests").array().default(sql`'{}'`),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const intents = pgTable("intents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  time: text("time").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  participantCount: integer("participant_count").default(0).notNull(),
  joinedUserIds: text("joined_user_ids").array().default(sql`'{}'`),
});

export const usersRelations = relations(users, ({ many }) => ({
  intents: many(intents),
}));

export const intentsRelations = relations(intents, ({ one }) => ({
  user: one(users, {
    fields: [intents.userId],
    references: [users.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  interests: true,
});

export const insertIntentSchema = createInsertSchema(intents).omit({
  id: true,
  createdAt: true,
  expiresAt: true,
  participantCount: true,
  joinedUserIds: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertIntent = z.infer<typeof insertIntentSchema>;
export type Intent = typeof intents.$inferSelect;
