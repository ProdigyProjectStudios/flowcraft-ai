import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  boolean,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  plan: varchar("plan").default("free"),
  apiCredits: integer("api_credits").default(1000),
  karmaPoints: integer("karma_points").default(0),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const workflows = pgTable("workflows", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  description: text("description"),
  nodes: jsonb("nodes").notNull().default([]),
  edges: jsonb("edges").notNull().default([]),
  status: varchar("status").notNull().default("draft"), // draft, active, paused, archived
  isTemplate: boolean("is_template").default(false),
  category: varchar("category"),
  tags: jsonb("tags").default([]),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const workflowExecutions = pgTable("workflow_executions", {
  id: uuid("id").primaryKey().defaultRandom(),
  workflowId: uuid("workflow_id").notNull().references(() => workflows.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: varchar("status").notNull().default("running"), // running, completed, failed, cancelled
  input: jsonb("input"),
  output: jsonb("output"),
  error: text("error"),
  executionTime: integer("execution_time"), // in milliseconds
  creditsUsed: integer("credits_used").default(0),
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const workflowTemplates = pgTable("workflow_templates", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name").notNull(),
  description: text("description"),
  category: varchar("category").notNull(),
  icon: varchar("icon").notNull(),
  nodes: jsonb("nodes").notNull(),
  edges: jsonb("edges").notNull(),
  tags: jsonb("tags").default([]),
  usageCount: integer("usage_count").default(0),
  isPopular: boolean("is_popular").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Custom AI agents table for dynamic agent creation
export const customAgents = pgTable("custom_agents", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  description: text("description"),
  type: varchar("type").notNull(), // 'decision', 'data_processor', 'content_generator', 'workflow_orchestrator', 'api_caller', 'custom'
  model: varchar("model").notNull(), // 'openai', 'anthropic', 'gemini'
  promptTemplate: text("prompt_template").notNull(),
  config: jsonb("config").default({}), // Additional configuration like temperature, max_tokens, etc.
  icon: varchar("icon").default("Bot"), // Lucide icon name
  color: varchar("color").default("bg-gray-500"), // CSS color class
  isActive: boolean("is_active").default(true),
  isPublic: boolean("is_public").default(false), // Allow sharing with other users
  usageCount: integer("usage_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Karma points tracking
export const karmaPoints = pgTable("karma_points", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  workflowId: uuid("workflow_id").references(() => workflows.id, { onDelete: "cascade" }),
  points: integer("points").notNull(),
  reason: varchar("reason").notNull(), // 'workflow_created', 'workflow_shared', 'efficient_design', 'creative_solution', 'execution_success', 'template_used'
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Digital badges
export const badges = pgTable("badges", {
  id: varchar("id").primaryKey(), // e.g., 'workflow_master', 'efficiency_expert'
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  icon: varchar("icon").notNull(), // Lucide icon name
  color: varchar("color").notNull(), // CSS color class
  requiredPoints: integer("required_points").notNull(),
  category: varchar("category").notNull(), // 'creativity', 'efficiency', 'productivity', 'collaboration'
  rarity: varchar("rarity").notNull().default("common"), // 'common', 'rare', 'epic', 'legendary'
  createdAt: timestamp("created_at").defaultNow(),
});

// User badges (many-to-many relationship)
export const userBadges = pgTable("user_badges", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  badgeId: varchar("badge_id").notNull().references(() => badges.id, { onDelete: "cascade" }),
  earnedAt: timestamp("earned_at").defaultNow(),
  workflowId: uuid("workflow_id").references(() => workflows.id, { onDelete: "set null" }), // Optional reference to the workflow that earned the badge
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  workflows: many(workflows),
  executions: many(workflowExecutions),
  karmaPoints: many(karmaPoints),
  userBadges: many(userBadges),
}));

export const workflowsRelations = relations(workflows, ({ one, many }) => ({
  user: one(users, {
    fields: [workflows.userId],
    references: [users.id],
  }),
  executions: many(workflowExecutions),
  karmaPoints: many(karmaPoints),
}));

export const workflowExecutionsRelations = relations(workflowExecutions, ({ one }) => ({
  workflow: one(workflows, {
    fields: [workflowExecutions.workflowId],
    references: [workflows.id],
  }),
  user: one(users, {
    fields: [workflowExecutions.userId],
    references: [users.id],
  }),
}));

export const customAgentsRelations = relations(customAgents, ({ one }) => ({
  user: one(users, {
    fields: [customAgents.userId],
    references: [users.id],
  }),
}));

export const karmaPointsRelations = relations(karmaPoints, ({ one }) => ({
  user: one(users, {
    fields: [karmaPoints.userId],
    references: [users.id],
  }),
  workflow: one(workflows, {
    fields: [karmaPoints.workflowId],
    references: [workflows.id],
  }),
}));

export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  user: one(users, {
    fields: [userBadges.userId],
    references: [users.id],
  }),
  badge: one(badges, {
    fields: [userBadges.badgeId],
    references: [badges.id],
  }),
  workflow: one(workflows, {
    fields: [userBadges.workflowId],
    references: [workflows.id],
  }),
}));

export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

// Insert schemas
export const insertWorkflowSchema = createInsertSchema(workflows).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertWorkflowExecutionSchema = createInsertSchema(workflowExecutions).omit({
  id: true,
  startedAt: true,
  completedAt: true,
});

export const insertCustomAgentSchema = createInsertSchema(customAgents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertKarmaPointSchema = createInsertSchema(karmaPoints).omit({
  id: true,
  createdAt: true,
});

export const insertBadgeSchema = createInsertSchema(badges).omit({
  createdAt: true,
});

export const insertUserBadgeSchema = createInsertSchema(userBadges).omit({
  id: true,
  earnedAt: true,
});

export const insertWorkflowTemplateSchema = createInsertSchema(workflowTemplates).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertWorkflow = z.infer<typeof insertWorkflowSchema>;
export type Workflow = typeof workflows.$inferSelect;
export type InsertWorkflowExecution = z.infer<typeof insertWorkflowExecutionSchema>;
export type WorkflowExecution = typeof workflowExecutions.$inferSelect;
export type InsertWorkflowTemplate = z.infer<typeof insertWorkflowTemplateSchema>;
export type WorkflowTemplate = typeof workflowTemplates.$inferSelect;
export type CustomAgent = typeof customAgents.$inferSelect;
export type InsertCustomAgent = z.infer<typeof insertCustomAgentSchema>;
export type KarmaPoint = typeof karmaPoints.$inferSelect;
export type InsertKarmaPoint = z.infer<typeof insertKarmaPointSchema>;
export type Badge = typeof badges.$inferSelect;
export type InsertBadge = z.infer<typeof insertBadgeSchema>;
export type UserBadge = typeof userBadges.$inferSelect;
export type InsertUserBadge = z.infer<typeof insertUserBadgeSchema>;
