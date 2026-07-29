import {
  users,
  workflows,
  workflowExecutions,
  workflowTemplates,
  customAgents,
  karmaPoints,
  badges,
  userBadges,
  type User,
  type UpsertUser,
  type InsertWorkflow,
  type Workflow,
  type InsertWorkflowExecution,
  type WorkflowExecution,
  type InsertWorkflowTemplate,
  type WorkflowTemplate,
  type CustomAgent,
  type InsertCustomAgent,
  type KarmaPoint,
  type InsertKarmaPoint,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type InsertUserBadge,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, notInArray, lte } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, stripeCustomerId?: string, stripeSubscriptionId?: string): Promise<User | undefined>;
  updateUserPlan(userId: string, plan: string): Promise<User | undefined>;
  deductCredits(userId: string, amount: number): Promise<User | undefined>;
  getUserStats(userId: string): Promise<any>;
  
  // Workflow operations
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  getWorkflow(id: string): Promise<Workflow | undefined>;
  getUserWorkflows(userId: string): Promise<Workflow[]>;
  updateWorkflow(id: string, updates: Partial<InsertWorkflow>): Promise<Workflow | undefined>;
  deleteWorkflow(id: string): Promise<void>;
  
  // Workflow execution operations
  createWorkflowExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution>;
  updateWorkflowExecution(id: string, updates: Partial<InsertWorkflowExecution>): Promise<void>;
  createExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution>;
  getExecution(id: string): Promise<WorkflowExecution | undefined>;
  getUserExecutions(userId: string): Promise<WorkflowExecution[]>;
  updateExecution(id: string, updates: Partial<InsertWorkflowExecution>): Promise<void>;
  
  // Workflow template operations
  createTemplate(template: InsertWorkflowTemplate): Promise<WorkflowTemplate>;
  getAllTemplates(): Promise<WorkflowTemplate[]>;
  getTemplatesByCategory(category: string): Promise<WorkflowTemplate[]>;
  incrementTemplateUsage(id: string): Promise<void>;
  getWorkflowTemplates(): Promise<WorkflowTemplate[]>;
  getPopularTemplates(): Promise<WorkflowTemplate[]>;
  getWorkflows(userId: string): Promise<Workflow[]>;
  getWorkflowExecutions(workflowId: string, userId: string): Promise<WorkflowExecution[]>;
  
  // Custom agent operations
  createCustomAgent(agent: InsertCustomAgent): Promise<CustomAgent>;
  getCustomAgent(id: string): Promise<CustomAgent | undefined>;
  getUserCustomAgents(userId: string): Promise<CustomAgent[]>;
  getAllCustomAgents(): Promise<CustomAgent[]>;
  getPublicCustomAgents(): Promise<CustomAgent[]>;
  updateCustomAgent(id: string, updates: Partial<InsertCustomAgent>): Promise<CustomAgent | undefined>;
  deleteCustomAgent(id: string): Promise<void>;
  incrementCustomAgentUsage(id: string): Promise<void>;
  
  // Karma system operations
  awardKarmaPoints(karmaData: InsertKarmaPoint): Promise<KarmaPoint>;
  getUserKarmaPoints(userId: string): Promise<KarmaPoint[]>;
  getTotalKarmaPoints(userId: string): Promise<number>;
  updateUserKarmaTotal(userId: string, points: number): Promise<void>;
  
  // Badge operations
  createBadge(badge: InsertBadge): Promise<Badge>;
  getAllBadges(): Promise<Badge[]>;
  getBadgesByCategory(category: string): Promise<Badge[]>;
  
  // User badge operations
  awardBadge(userBadgeData: InsertUserBadge): Promise<UserBadge>;
  getUserBadges(userId: string): Promise<UserBadge[]>;
  checkEligibleBadges(userId: string, totalKarma: number): Promise<Badge[]>;
  hasUserEarnedBadge(userId: string, badgeId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, stripeCustomerId?: string, stripeSubscriptionId?: string): Promise<User | undefined> {
    const updateData: any = { updatedAt: new Date() };
    if (stripeCustomerId) updateData.stripeCustomerId = stripeCustomerId;
    if (stripeSubscriptionId) updateData.stripeSubscriptionId = stripeSubscriptionId;

    const [user] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async updateUserPlan(userId: string, plan: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ plan, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async deductCredits(userId: string, amount: number): Promise<User | undefined> {
    const currentUser = await this.getUser(userId);
    if (!currentUser) return undefined;
    
    const [user] = await db
      .update(users)
      .set({ 
        apiCredits: Math.max(0, currentUser.apiCredits - amount),
        updatedAt: new Date() 
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Workflow operations
  async createWorkflow(workflow: InsertWorkflow): Promise<Workflow> {
    const [newWorkflow] = await db.insert(workflows).values(workflow).returning();
    return newWorkflow;
  }

  async getWorkflow(id: string): Promise<Workflow | undefined> {
    const [workflow] = await db.select().from(workflows).where(eq(workflows.id, id));
    return workflow;
  }

  async getUserWorkflows(userId: string): Promise<Workflow[]> {
    return await db
      .select()
      .from(workflows)
      .where(eq(workflows.userId, userId))
      .orderBy(desc(workflows.updatedAt));
  }

  async updateWorkflow(id: string, updates: Partial<InsertWorkflow>): Promise<Workflow | undefined> {
    const [workflow] = await db
      .update(workflows)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(workflows.id, id))
      .returning();
    return workflow;
  }

  async deleteWorkflow(id: string): Promise<void> {
    await db.delete(workflows).where(eq(workflows.id, id));
  }

  // Workflow execution operations
  async createWorkflowExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution> {
    const [newExecution] = await db.insert(workflowExecutions).values(execution).returning();
    return newExecution;
  }

  async updateWorkflowExecution(id: string, updates: Partial<InsertWorkflowExecution>): Promise<WorkflowExecution> {
    const [updatedExecution] = await db
      .update(workflowExecutions)
      .set(updates)
      .where(eq(workflowExecutions.id, id))
      .returning();
    return updatedExecution;
  }

  async createExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution> {
    const [newExecution] = await db.insert(workflowExecutions).values(execution).returning();
    return newExecution;
  }

  async getExecution(id: string): Promise<WorkflowExecution | undefined> {
    const [execution] = await db.select().from(workflowExecutions).where(eq(workflowExecutions.id, id));
    return execution;
  }

  async getUserExecutions(userId: string): Promise<WorkflowExecution[]> {
    console.log('Database: Getting executions for user:', userId);
    const executions = await db
      .select()
      .from(workflowExecutions)
      .where(eq(workflowExecutions.userId, userId))
      .orderBy(desc(workflowExecutions.startedAt));
    console.log('Database: Found executions:', executions.length);
    if (executions.length > 0) {
      console.log('Database: Sample execution:', JSON.stringify(executions[0], null, 2));
    }
    return executions;
  }

  async updateExecution(id: string, updates: Partial<InsertWorkflowExecution>): Promise<void> {
    await db
      .update(workflowExecutions)
      .set(updates)
      .where(eq(workflowExecutions.id, id));
  }

  // Workflow template operations
  async createTemplate(template: InsertWorkflowTemplate): Promise<WorkflowTemplate> {
    const [newTemplate] = await db.insert(workflowTemplates).values(template).returning();
    return newTemplate;
  }

  async getAllTemplates(): Promise<WorkflowTemplate[]> {
    return await db
      .select()
      .from(workflowTemplates)
      .orderBy(desc(workflowTemplates.usageCount));
  }

  async getTemplatesByCategory(category: string): Promise<WorkflowTemplate[]> {
    return await db
      .select()
      .from(workflowTemplates)
      .where(eq(workflowTemplates.category, category))
      .orderBy(desc(workflowTemplates.usageCount));
  }

  async incrementTemplateUsage(id: string): Promise<void> {
    const template = await db.select().from(workflowTemplates).where(eq(workflowTemplates.id, id));
    if (template[0]) {
      await db
        .update(workflowTemplates)
        .set({ 
          usageCount: template[0].usageCount + 1
        })
        .where(eq(workflowTemplates.id, id));
    }
  }

  // Additional methods needed by routes
  async getUserStats(userId: string): Promise<any> {
    const workflows = await this.getUserWorkflows(userId);
    const executions = await this.getUserExecutions(userId);
    
    return {
      totalWorkflows: workflows.length,
      totalExecutions: executions.length,
      activeAgents: 24,
      successRate: 94
    };
  }

  async getWorkflowTemplates(): Promise<WorkflowTemplate[]> {
    return await this.getAllTemplates();
  }

  async getPopularTemplates(): Promise<WorkflowTemplate[]> {
    return await db
      .select()
      .from(workflowTemplates)
      .orderBy(desc(workflowTemplates.usageCount))
      .limit(6);
  }

  // Additional helper methods for routes compatibility
  async getWorkflows(userId: string): Promise<Workflow[]> {
    return await this.getUserWorkflows(userId);
  }

  async getWorkflowExecutions(workflowId: string, userId: string): Promise<WorkflowExecution[]> {
    return await db
      .select()
      .from(workflowExecutions)
      .where(and(eq(workflowExecutions.workflowId, workflowId), eq(workflowExecutions.userId, userId)))
      .orderBy(desc(workflowExecutions.startedAt));
  }

  // Custom agent operations
  async createCustomAgent(agent: InsertCustomAgent): Promise<CustomAgent> {
    const [newAgent] = await db.insert(customAgents).values(agent).returning();
    return newAgent;
  }

  async getCustomAgent(id: string): Promise<CustomAgent | undefined> {
    const [agent] = await db.select().from(customAgents).where(eq(customAgents.id, id));
    return agent;
  }

  async getUserCustomAgents(userId: string): Promise<CustomAgent[]> {
    return await db
      .select()
      .from(customAgents)
      .where(and(eq(customAgents.userId, userId), eq(customAgents.isActive, true)))
      .orderBy(desc(customAgents.createdAt));
  }

  async getAllCustomAgents(): Promise<CustomAgent[]> {
    return await db
      .select()
      .from(customAgents)
      .where(eq(customAgents.isActive, true))
      .orderBy(desc(customAgents.usageCount));
  }

  async getPublicCustomAgents(): Promise<CustomAgent[]> {
    return await db
      .select()
      .from(customAgents)
      .where(and(eq(customAgents.isPublic, true), eq(customAgents.isActive, true)))
      .orderBy(desc(customAgents.usageCount));
  }

  async updateCustomAgent(id: string, updates: Partial<InsertCustomAgent>): Promise<CustomAgent | undefined> {
    const [agent] = await db
      .update(customAgents)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(customAgents.id, id))
      .returning();
    return agent;
  }

  async deleteCustomAgent(id: string): Promise<void> {
    await db
      .update(customAgents)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(customAgents.id, id));
  }

  async incrementCustomAgentUsage(id: string): Promise<void> {
    const agent = await this.getCustomAgent(id);
    if (agent) {
      await db
        .update(customAgents)
        .set({ 
          usageCount: agent.usageCount + 1,
          updatedAt: new Date()
        })
        .where(eq(customAgents.id, id));
    }
  }

  // Karma system operations
  async awardKarmaPoints(karmaData: InsertKarmaPoint): Promise<KarmaPoint> {
    const [karmaPoint] = await db.insert(karmaPoints).values(karmaData).returning();
    
    // Update user's total karma points
    const user = await this.getUser(karmaData.userId);
    if (user) {
      await db
        .update(users)
        .set({ 
          karmaPoints: (user.karmaPoints || 0) + karmaData.points,
          updatedAt: new Date()
        })
        .where(eq(users.id, karmaData.userId));
    }
    
    return karmaPoint;
  }

  async getUserKarmaPoints(userId: string): Promise<KarmaPoint[]> {
    return await db
      .select()
      .from(karmaPoints)
      .where(eq(karmaPoints.userId, userId))
      .orderBy(desc(karmaPoints.createdAt));
  }

  async getTotalKarmaPoints(userId: string): Promise<number> {
    const user = await this.getUser(userId);
    return user?.karmaPoints || 0;
  }

  async updateUserKarmaTotal(userId: string, points: number): Promise<void> {
    await db
      .update(users)
      .set({ 
        karmaPoints: points,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  // Badge operations
  async createBadge(badge: InsertBadge): Promise<Badge> {
    const [newBadge] = await db.insert(badges).values(badge).returning();
    return newBadge;
  }

  async getAllBadges(): Promise<Badge[]> {
    return await db
      .select()
      .from(badges)
      .orderBy(badges.category, badges.requiredPoints);
  }

  async getBadgesByCategory(category: string): Promise<Badge[]> {
    return await db
      .select()
      .from(badges)
      .where(eq(badges.category, category))
      .orderBy(badges.requiredPoints);
  }

  // User badge operations
  async awardBadge(userBadgeData: InsertUserBadge): Promise<UserBadge> {
    const [userBadge] = await db.insert(userBadges).values(userBadgeData).returning();
    return userBadge;
  }

  async getUserBadges(userId: string): Promise<UserBadge[]> {
    return await db
      .select({
        id: userBadges.id,
        userId: userBadges.userId,
        badgeId: userBadges.badgeId,
        earnedAt: userBadges.earnedAt,
        workflowId: userBadges.workflowId,
        badge: {
          id: badges.id,
          name: badges.name,
          description: badges.description,
          icon: badges.icon,
          color: badges.color,
          requiredPoints: badges.requiredPoints,
          category: badges.category,
          rarity: badges.rarity,
          createdAt: badges.createdAt,
        }
      })
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(eq(userBadges.userId, userId))
      .orderBy(desc(userBadges.earnedAt));
  }

  async checkEligibleBadges(userId: string, totalKarma: number): Promise<Badge[]> {
    const userBadgeIds = await db
      .select({ badgeId: userBadges.badgeId })
      .from(userBadges)
      .where(eq(userBadges.userId, userId));
    
    const earnedBadgeIds = userBadgeIds.map(ub => ub.badgeId);
    
    // Get badges that user is eligible for but hasn't earned yet
    const query = db
      .select()
      .from(badges)
      .where(lte(badges.requiredPoints, totalKarma));
    
    if (earnedBadgeIds.length > 0) {
      return await query.where(notInArray(badges.id, earnedBadgeIds));
    } else {
      return await query;
    }
  }

  async hasUserEarnedBadge(userId: string, badgeId: string): Promise<boolean> {
    const [userBadge] = await db
      .select()
      .from(userBadges)
      .where(and(eq(userBadges.userId, userId), eq(userBadges.badgeId, badgeId)))
      .limit(1);
    
    return !!userBadge;
  }
}