import {
  type User,
  type UpsertUser,
  type Workflow,
  type InsertWorkflow,
  type WorkflowExecution,
  type InsertWorkflowExecution,
  type WorkflowTemplate,
} from "@shared/schema";

// Interface for storage operations
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Workflow operations
  getWorkflow(id: string): Promise<Workflow | undefined>;
  getUserWorkflows(userId: string): Promise<Workflow[]>;
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  updateWorkflow(id: string, updates: Partial<Workflow>): Promise<Workflow | undefined>;
  deleteWorkflow(id: string): Promise<boolean>;
  
  // Execution operations
  createExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution>;
  getExecution(id: string): Promise<WorkflowExecution | undefined>;
  getUserExecutions(userId: string): Promise<WorkflowExecution[]>;
  updateExecution(id: string, updates: Partial<WorkflowExecution>): Promise<WorkflowExecution | undefined>;
  
  // Template operations
  getTemplates(): Promise<WorkflowTemplate[]>;
  getPopularTemplates(limit?: number): Promise<WorkflowTemplate[]>;
}

// In-memory storage implementation - easily replaceable with database
export class MemoryStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private workflows: Map<string, Workflow> = new Map();
  private executions: Map<string, WorkflowExecution> = new Map();
  private templates: WorkflowTemplate[] = [];

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample templates for demonstration
    this.templates = [
      {
        id: "template-1",
        name: "Content Generation Pipeline",
        description: "Automated content creation with AI review and optimization",
        category: "content",
        icon: "MessageSquare",
        nodes: [
          {
            id: "node-1",
            type: "content_generator",
            position: { x: 100, y: 100 },
            data: { label: "Content Generator", type: "content_generator" }
          },
          {
            id: "node-2", 
            type: "decision_agent",
            position: { x: 300, y: 100 },
            data: { label: "Quality Review", type: "decision_agent" }
          }
        ],
        edges: [
          { id: "edge-1", source: "node-1", target: "node-2" }
        ],
        tags: ["content", "ai", "automation"],
        usageCount: 234,
        isPopular: true,
        createdAt: new Date(),
      },
      {
        id: "template-2",
        name: "Data Analysis Workflow",
        description: "Intelligent data processing with insights generation",
        category: "analytics",
        icon: "Database",
        nodes: [
          {
            id: "node-1",
            type: "data_processor",
            position: { x: 100, y: 100 },
            data: { label: "Data Processor", type: "data_processor" }
          }
        ],
        edges: [],
        tags: ["data", "analytics", "insights"],
        usageCount: 156,
        isPopular: true,
        createdAt: new Date(),
      },
      {
        id: "template-3",
        name: "API Integration Hub",
        description: "Smart API orchestration with error handling",
        category: "integration",
        icon: "Globe",
        nodes: [
          {
            id: "node-1",
            type: "api_caller",
            position: { x: 100, y: 100 },
            data: { label: "API Caller", type: "api_caller" }
          }
        ],
        edges: [],
        tags: ["api", "integration", "automation"],
        usageCount: 89,
        isPopular: false,
        createdAt: new Date(),
      }
    ];
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const now = new Date();
    const existingUser = this.users.get(userData.id);
    
    const user: User = {
      ...userData,
      plan: userData.plan || "free",
      apiCredits: userData.apiCredits || 1000,
      createdAt: existingUser?.createdAt || now,
      updatedAt: now,
    };
    
    this.users.set(userData.id, user);
    return user;
  }

  // Workflow operations
  async getWorkflow(id: string): Promise<Workflow | undefined> {
    return this.workflows.get(id);
  }

  async getUserWorkflows(userId: string): Promise<Workflow[]> {
    return Array.from(this.workflows.values()).filter(w => w.userId === userId);
  }

  async createWorkflow(workflowData: InsertWorkflow): Promise<Workflow> {
    const id = `workflow-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();
    
    const workflow: Workflow = {
      id,
      ...workflowData,
      nodes: workflowData.nodes || [],
      edges: workflowData.edges || [],
      status: workflowData.status || "draft",
      isTemplate: workflowData.isTemplate || false,
      tags: workflowData.tags || [],
      version: workflowData.version || 1,
      createdAt: now,
      updatedAt: now,
    };
    
    this.workflows.set(id, workflow);
    return workflow;
  }

  async updateWorkflow(id: string, updates: Partial<Workflow>): Promise<Workflow | undefined> {
    const existing = this.workflows.get(id);
    if (!existing) return undefined;
    
    const updated: Workflow = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.workflows.set(id, updated);
    return updated;
  }

  async deleteWorkflow(id: string): Promise<boolean> {
    return this.workflows.delete(id);
  }

  // Execution operations
  async createExecution(executionData: InsertWorkflowExecution): Promise<WorkflowExecution> {
    const id = `execution-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();
    
    const execution: WorkflowExecution = {
      id,
      ...executionData,
      status: executionData.status || "running",
      creditsUsed: executionData.creditsUsed || 0,
      startedAt: now,
      completedAt: executionData.status === "completed" ? now : null,
    };
    
    this.executions.set(id, execution);
    return execution;
  }

  async getExecution(id: string): Promise<WorkflowExecution | undefined> {
    return this.executions.get(id);
  }

  async getUserExecutions(userId: string): Promise<WorkflowExecution[]> {
    return Array.from(this.executions.values()).filter(e => e.userId === userId);
  }

  async updateExecution(id: string, updates: Partial<WorkflowExecution>): Promise<WorkflowExecution | undefined> {
    const existing = this.executions.get(id);
    if (!existing) return undefined;
    
    const updated: WorkflowExecution = {
      ...existing,
      ...updates,
      completedAt: updates.status === "completed" ? new Date() : existing.completedAt,
    };
    
    this.executions.set(id, updated);
    return updated;
  }

  // Template operations
  async getTemplates(): Promise<WorkflowTemplate[]> {
    return [...this.templates];
  }

  async getPopularTemplates(limit: number = 10): Promise<WorkflowTemplate[]> {
    return this.templates
      .filter(t => t.isPopular)
      .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
      .slice(0, limit);
  }

  // Utility methods for easy database migration
  clearAll() {
    this.users.clear();
    this.workflows.clear();
    this.executions.clear();
    this.templates = [];
  }

  getStats() {
    return {
      users: this.users.size,
      workflows: this.workflows.size,
      executions: this.executions.size,
      templates: this.templates.length,
    };
  }
}

// Export singleton instance
export const storage = new MemoryStorage();