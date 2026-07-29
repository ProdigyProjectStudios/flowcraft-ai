import { storage } from "../storage";
import type { InsertKarmaPoint, InsertUserBadge } from "@shared/schema";

export class KarmaService {
  // Points system
  private static readonly POINTS = {
    WORKFLOW_CREATED: 10,
    WORKFLOW_EXECUTED: 5,
    WORKFLOW_SHARED: 15,
    EFFICIENT_DESIGN: 20, // Less than 5 nodes, successful execution
    CREATIVE_SOLUTION: 25, // Using 3+ different agent types
    EXECUTION_SUCCESS: 3,
    TEMPLATE_USED: 2,
    CUSTOM_AGENT_CREATED: 30,
    FIRST_WORKFLOW: 50, // Bonus for first workflow
  };

  // Award karma points for various actions
  static async awardPoints(
    userId: string, 
    reason: string, 
    workflowId?: string, 
    customPoints?: number
  ): Promise<void> {
    const points = customPoints || this.POINTS[reason as keyof typeof this.POINTS] || 0;
    
    if (points <= 0) return;

    const karmaData: InsertKarmaPoint = {
      userId,
      workflowId,
      points,
      reason,
      description: this.getReasonDescription(reason),
    };

    await storage.awardKarmaPoints(karmaData);
    
    // Check for new badges after awarding points
    await this.checkAndAwardBadges(userId);
  }

  // Check if user is eligible for new badges and award them
  static async checkAndAwardBadges(userId: string): Promise<void> {
    const totalKarma = await storage.getTotalKarmaPoints(userId);
    const eligibleBadges = await storage.checkEligibleBadges(userId, totalKarma);
    
    for (const badge of eligibleBadges) {
      const hasEarned = await storage.hasUserEarnedBadge(userId, badge.id);
      if (!hasEarned) {
        const userBadgeData: InsertUserBadge = {
          userId,
          badgeId: badge.id,
        };
        await storage.awardBadge(userBadgeData);
      }
    }
  }

  // Award points for workflow creation with analysis
  static async awardWorkflowCreationPoints(
    userId: string, 
    workflowId: string, 
    nodes: any[], 
    edges: any[]
  ): Promise<void> {
    // Base points for creating workflow
    await this.awardPoints(userId, 'WORKFLOW_CREATED', workflowId);
    
    // Check if it's user's first workflow
    const userWorkflows = await storage.getUserWorkflows(userId);
    if (userWorkflows.length === 1) {
      await this.awardPoints(userId, 'FIRST_WORKFLOW', workflowId);
    }
    
    // Bonus for efficient design (less than 5 nodes)
    if (nodes.length <= 4 && nodes.length >= 2) {
      await this.awardPoints(userId, 'EFFICIENT_DESIGN', workflowId);
    }
    
    // Bonus for creative solution (using 3+ different agent types)
    const agentTypes = new Set(nodes.map(node => node.data?.type).filter(Boolean));
    if (agentTypes.size >= 3) {
      await this.awardPoints(userId, 'CREATIVE_SOLUTION', workflowId);
    }
  }

  // Award points for successful workflow execution
  static async awardExecutionPoints(
    userId: string, 
    workflowId: string, 
    executionTime: number, 
    wasSuccessful: boolean
  ): Promise<void> {
    if (wasSuccessful) {
      await this.awardPoints(userId, 'EXECUTION_SUCCESS', workflowId);
      
      // Bonus for fast execution (under 10 seconds)
      if (executionTime < 10000) {
        await this.awardPoints(userId, 'EFFICIENT_DESIGN', workflowId, 5);
      }
    }
  }

  private static getReasonDescription(reason: string): string {
    const descriptions: Record<string, string> = {
      WORKFLOW_CREATED: 'Created a new workflow',
      WORKFLOW_EXECUTED: 'Executed a workflow',
      WORKFLOW_SHARED: 'Shared a workflow publicly',
      EFFICIENT_DESIGN: 'Created an efficient workflow design',
      CREATIVE_SOLUTION: 'Built a creative multi-agent solution',
      EXECUTION_SUCCESS: 'Successfully executed a workflow',
      TEMPLATE_USED: 'Used a workflow template',
      CUSTOM_AGENT_CREATED: 'Created a custom AI agent',
      FIRST_WORKFLOW: 'Built your first workflow',
    };
    
    return descriptions[reason] || reason.toLowerCase().replace(/_/g, ' ');
  }
}

// Initial badges data
export const INITIAL_BADGES = [
  // Creativity badges
  {
    id: 'first_workflow',
    name: 'Getting Started',
    description: 'Created your first workflow',
    icon: 'Rocket',
    color: 'bg-green-500',
    requiredPoints: 50,
    category: 'creativity',
    rarity: 'common',
  },
  {
    id: 'workflow_creator',
    name: 'Workflow Creator',
    description: 'Created 5 workflows',
    icon: 'Workflow',
    color: 'bg-blue-500',
    requiredPoints: 100,
    category: 'creativity',
    rarity: 'common',
  },
  {
    id: 'automation_architect',
    name: 'Automation Architect',
    description: 'Created 15 workflows',
    icon: 'Building',
    color: 'bg-purple-500',
    requiredPoints: 250,
    category: 'creativity',
    rarity: 'rare',
  },
  
  // Efficiency badges
  {
    id: 'efficiency_expert',
    name: 'Efficiency Expert',
    description: 'Built 5 efficient workflows',
    icon: 'Zap',
    color: 'bg-yellow-500',
    requiredPoints: 150,
    category: 'efficiency',
    rarity: 'common',
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Executed 20 workflows successfully',
    icon: 'Gauge',
    color: 'bg-red-500',
    requiredPoints: 200,
    category: 'efficiency',
    rarity: 'rare',
  },
  
  // Productivity badges
  {
    id: 'template_master',
    name: 'Template Master',
    description: 'Used 10 different templates',
    icon: 'Library',
    color: 'bg-indigo-500',
    requiredPoints: 120,
    category: 'productivity',
    rarity: 'common',
  },
  {
    id: 'power_user',
    name: 'Power User',
    description: 'Accumulated 500 karma points',
    icon: 'Crown',
    color: 'bg-gold-500',
    requiredPoints: 500,
    category: 'productivity',
    rarity: 'epic',
  },
  
  // Collaboration badges
  {
    id: 'agent_innovator',
    name: 'Agent Innovator',
    description: 'Created 3 custom agents',
    icon: 'Bot',
    color: 'bg-cyan-500',
    requiredPoints: 150,
    category: 'collaboration',
    rarity: 'rare',
  },
  {
    id: 'workflow_legend',
    name: 'Workflow Legend',
    description: 'Accumulated 1000 karma points',
    icon: 'Trophy',
    color: 'bg-amber-500',
    requiredPoints: 1000,
    category: 'collaboration',
    rarity: 'legendary',
  },
];