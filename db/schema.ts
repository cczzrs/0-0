import { check, index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const messages = sqliteTable("messages", {
  id: integer().primaryKey({ autoIncrement: true }),
  submissionId: text("submission_id").notNull().unique(),
  message: text().notNull(),
  name: text(),
  location: text(),
  avatar: text(),
  avatarKey: text("avatar_key"),
  createdAt: text("created_at").notNull(),
  hidden: integer({ mode: "boolean" }).notNull().default(false),
}, (table) => [index("messages_visibility").on(table.hidden, table.id)]);

export const rateLimits = sqliteTable("guestbook_rate_limits", {
  key: text().primaryKey(),
  count: integer().notNull(),
  expiresAt: integer("expires_at").notNull(),
}, (table) => [index("guestbook_rate_expiry").on(table.expiresAt)]);

export const releases = sqliteTable("project_releases", {
  projectId: text("project_id").primaryKey(),
  deploymentId: text("deployment_id").notNull(),
  releasedAt: text("released_at").notNull(),
}, (table) => [check("project_releases_project", sql`${table.projectId} in ('jkrd7', 'ov9281', 'fabric', 'modelshow')`)]);
