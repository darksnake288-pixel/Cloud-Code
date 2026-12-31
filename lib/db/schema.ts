import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const snippets = pgTable("snippets", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  code: text("code").notNull(),
  description: text("description"),
  language: text("language").notNull().default("text"),
  tag: text("tag").notNull().default("utils"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
    .notNull()
    .defaultNow(),
});
