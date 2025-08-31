import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  roles: text("roles").notNull(),
  coreIndustry: text("core_industry").notNull(),
  yearsOfExperience: integer("years_of_experience").notNull(),
  currentGpaAtIsb: decimal("current_gpa_at_isb", { precision: 3, scale: 1 }).notNull(),
  feedbackScore: decimal("feedback_score", { precision: 3, scale: 1 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  modifiedAt: timestamp("modified_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  feedbackScore: true,
  createdAt: true,
  modifiedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
