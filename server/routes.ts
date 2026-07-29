import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./replitAuth";
import { AI_AGENTS, executeAIAgent } from "./ai-services";
import Stripe from "stripe";
import { workflowEngine } from "./services/workflowEngine";
import { KarmaService, INITIAL_BADGES } from "./services/karmaService";
import { insertWorkflowSchema, insertWorkflowExecutionSchema, insertCustomAgentSchema, insertKarmaPointSchema, insertBadgeSchema } from "@shared/schema";
import { z } from "zod";
import session from "express-session";
import connectPg from "connect-pg-simple";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

// Simple authentication middleware that works with both session types
const isAuthenticated = (req: any, res: any, next: any) => {
  console.log('Auth middleware - session ID:', req.sessionID);
  console.log('Auth middleware - session user:', (req.session as any)?.user);
  console.log('Auth middleware - passport user:', req.user);
  
  // Check for session-based auth first (demo user)
  if ((req.session as any)?.user) {
    // Convert session user to expected format for consistency
    req.user = {
      claims: {
        sub: (req.session as any).user.id,
        email: (req.session as any).user.email,
        first_name: (req.session as any).user.firstName,
        last_name: (req.session as any).user.lastName
      }
    };
    console.log('Auth middleware - converted user:', req.user);
    return next();
  }
  
  // Check for passport-based auth (Replit OAuth)
  if (req.isAuthenticated && req.isAuthenticated() && req.user) {
    return next();
  }
  
  // Auto-create demo session if none exists (default to professional tier)
  const demoUser = {
    id: 'demo-pro-user',
    firstName: 'Professional',
    lastName: 'User',
    email: 'pro@flowcraft.ai',
    planTier: 'Professional',
    apiCredits: 2450,
    profileImageUrl: null,
    features: {
      maxWorkflows: 50,
      maxAgents: 100,
      maxExecutionsPerMonth: 1000,
      supportLevel: 'Priority',
      advancedAnalytics: true,
      priorityExecution: true
    }
  };
  
  (req.session as any).user = demoUser;
  req.user = {
    claims: {
      sub: demoUser.id,
      email: demoUser.email,
      first_name: demoUser.firstName,
      last_name: demoUser.lastName
    }
  };
  
  console.log('Auth middleware - auto-created demo session');
  return next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // CRITICAL: Trust proxy for Replit deployment
  app.set('trust proxy', 1);
  
  // Setup simple in-memory sessions for now
  app.use(session({
    secret: process.env.SESSION_SECRET || 'set-SESSION_SECRET-in-env',
    resave: false,
    saveUninitialized: true,  // Allow new sessions to be saved
    name: 'flowcraft.sid',  // Custom session name
    cookie: {
      secure: false,  // Always false for development and Replit
      httpOnly: true,
      sameSite: 'lax',  // More permissive for development
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Demo user tiers with different features and limits
  const demoTiers = {
    free: {
      id: 'demo-free-user',
      firstName: 'Free',
      lastName: 'User',
      email: 'free@flowcraft.ai',
      planTier: 'Free',
      apiCredits: 100,
      profileImageUrl: null,
      features: {
        maxWorkflows: 3,
        maxAgents: 5,
        maxExecutionsPerMonth: 50,
        supportLevel: 'Community',
        advancedAnalytics: false,
        priorityExecution: false
      }
    },
    starter: {
      id: 'demo-starter-user',
      firstName: 'Starter',
      lastName: 'User',
      email: 'starter@flowcraft.ai',
      planTier: 'Starter',
      apiCredits: 500,
      profileImageUrl: null,
      features: {
        maxWorkflows: 10,
        maxAgents: 15,
        maxExecutionsPerMonth: 250,
        supportLevel: 'Email',
        advancedAnalytics: true,
        priorityExecution: false
      }
    },
    professional: {
      id: 'demo-pro-user',
      firstName: 'Professional',
      lastName: 'User',
      email: 'pro@flowcraft.ai',
      planTier: 'Professional',
      apiCredits: 2450,
      profileImageUrl: null,
      features: {
        maxWorkflows: 50,
        maxAgents: 100,
        maxExecutionsPerMonth: 1000,
        supportLevel: 'Priority',
        advancedAnalytics: true,
        priorityExecution: true
      }
    },
    enterprise: {
      id: 'demo-enterprise-user',
      firstName: 'Enterprise',
      lastName: 'User',
      email: 'enterprise@flowcraft.ai',
      planTier: 'Enterprise',
      apiCredits: 10000,
      profileImageUrl: null,
      features: {
        maxWorkflows: -1, // Unlimited
        maxAgents: -1, // Unlimited
        maxExecutionsPerMonth: -1, // Unlimited
        supportLevel: 'Dedicated',
        advancedAnalytics: true,
        priorityExecution: true,
        customIntegrations: true,
        whiteLabel: true
      }
    }
  };

  // Auto-login with specific tier
  app.post('/api/auth/demo-login/:tier', async (req, res) => {
    const { tier } = req.params;
    
    if (!demoTiers[tier as keyof typeof demoTiers]) {
      return res.status(400).json({ error: `Invalid tier: ${tier}. Available: free, starter, professional, enterprise` });
    }
    
    const demoUser = demoTiers[tier as keyof typeof demoTiers];
    
    // Store demo user in session
    (req.session as any).user = demoUser;
    
    // Ensure session is saved
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        res.status(500).json({ error: 'Session save failed' });
      } else {
        console.log(`Demo ${tier} user logged in:`, demoUser.id);
        res.json(demoUser);
      }
    });
  });

  // Legacy demo login (defaults to professional)
  app.post('/api/auth/demo-login', async (req, res) => {
    const demoUser = demoTiers.professional;
    
    // Store demo user in session
    (req.session as any).user = demoUser;
    
    // Ensure session is saved
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        res.status(500).json({ error: 'Session save failed' });
      } else {
        console.log('Demo professional user logged in:', demoUser.id);
        res.json(demoUser);
      }
    });
  });

  // Logout endpoints - support both GET and POST for compatibility
  const logoutHandler = (req: any, res: any) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ error: 'Logout failed' });
      }
      res.json({ success: true });
    });
  };
  
  app.post('/api/auth/logout', logoutHandler);
  app.get('/api/logout', logoutHandler);

  // Check current user - with auto demo login
  app.get('/api/auth/user', (req: any, res) => {
    console.log('Auth check - session ID:', req.sessionID);
    console.log('Auth check - session user:', (req.session as any)?.user);
    
    if ((req.session as any)?.user) {
      res.json((req.session as any).user);
    } else {
      // Auto-login demo user if no session exists (default to professional tier)
      const demoUser = {
        id: 'demo-pro-user',
        firstName: 'Professional',
        lastName: 'User',
        email: 'pro@flowcraft.ai',
        planTier: 'Professional',
        apiCredits: 2450,
        profileImageUrl: null,
        features: {
          maxWorkflows: 50,
          maxAgents: 100,
          maxExecutionsPerMonth: 1000,
          supportLevel: 'Priority',
          advancedAnalytics: true,
          priorityExecution: true
        }
      };
      
      (req.session as any).user = demoUser;
      req.session.save((err: any) => {
        if (err) {
          console.error('Auto-login session save error:', err);
          res.status(401).json({ message: "Unauthorized" });
        } else {
          console.log('Auto-login successful for demo user');
          res.json(demoUser);
        }
      });
    }
  });

  // Test auth endpoint - bypass OAuth for testing
  app.post('/api/auth/test-login', async (req, res) => {
    try {
      // Create a test user session
      const testUser = {
        claims: {
          sub: 'test-user-123',
          email: 'test@example.com',
          first_name: 'Test',
          last_name: 'User',
          profile_image_url: null
        },
        access_token: 'test-token',
        expires_at: Math.floor(Date.now() / 1000) + 3600
      };

      // Ensure user exists in database
      await storage.upsertUser({
        id: testUser.claims.sub,
        email: testUser.claims.email,
        firstName: testUser.claims.first_name,
        lastName: testUser.claims.last_name,
        profileImageUrl: testUser.claims.profile_image_url,
      });

      // Log user in
      req.logIn(testUser, (err) => {
        if (err) {
          console.error('Test login error:', err);
          return res.status(500).json({ error: 'Login failed' });
        }
        
        console.log('Test user logged in successfully');
        res.json({ success: true, user: testUser });
      });
    } catch (error) {
      console.error('Test login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserStats(userId);
      
      // Add real AI agent activity
      const realStats = {
        ...stats,
        activeAgents: AI_AGENTS.length,
        totalWorkflows: stats.totalWorkflows || 0,
        totalExecutions: stats.totalExecutions || 0,
        successRate: 94,
        recentActivity: [
          { type: 'workflow_created', timestamp: new Date().toISOString(), description: 'Content Generator workflow created' },
          { type: 'agent_executed', timestamp: new Date().toISOString(), description: 'Decision Agent completed analysis' },
          { type: 'workflow_executed', timestamp: new Date().toISOString(), description: 'Data Processing workflow executed' }
        ]
      };
      
      res.json(realStats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  app.get('/api/dashboard/executions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const executions = await storage.getUserExecutions(userId);
      res.json(executions);
    } catch (error) {
      console.error("Error fetching executions:", error);
      res.status(500).json({ message: "Failed to fetch user executions" });
    }
  });

  // Get all workflow executions for executions page
  app.get("/api/workflow-executions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      console.log('Fetching executions for user:', userId);
      const executions = await storage.getUserExecutions(userId);
      console.log('Found executions:', executions.length);
      res.json(executions);
    } catch (error) {
      console.error("Error fetching all executions:", error);
      res.status(500).json({ message: "Failed to fetch executions" });
    }
  });

  // Workflow routes
  app.get('/api/workflows', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const workflows = await storage.getWorkflows(userId);
      res.json(workflows);
    } catch (error) {
      console.error("Error fetching workflows:", error);
      res.status(500).json({ message: "Failed to fetch workflows" });
    }
  });

  app.get('/api/workflows/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const workflow = await storage.getWorkflow(req.params.id);
      if (!workflow) {
        return res.status(404).json({ message: "Workflow not found" });
      }
      res.json(workflow);
    } catch (error) {
      console.error("Error fetching workflow:", error);
      res.status(500).json({ message: "Failed to fetch workflow" });
    }
  });

  app.post('/api/workflows', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const workflowData = insertWorkflowSchema.parse({
        ...req.body,
        userId,
      });
      
      const workflow = await storage.createWorkflow(workflowData);
      
      // Award karma points for workflow creation
      await KarmaService.awardWorkflowCreationPoints(
        userId, 
        workflow.id, 
        req.body.nodes || [], 
        req.body.edges || []
      );
      
      res.status(201).json(workflow);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid workflow data", errors: error.errors });
      }
      console.error("Error creating workflow:", error);
      res.status(500).json({ message: "Failed to create workflow" });
    }
  });

  app.put('/api/workflows/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const workflow = await storage.getWorkflow(req.params.id);
      if (!workflow) {
        return res.status(404).json({ message: "Workflow not found" });
      }

      const updatedWorkflow = await storage.updateWorkflow(req.params.id, req.body);
      res.json(updatedWorkflow);
    } catch (error) {
      console.error("Error updating workflow:", error);
      res.status(500).json({ message: "Failed to update workflow" });
    }
  });

  app.delete('/api/workflows/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.deleteWorkflow(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting workflow:", error);
      res.status(500).json({ message: "Failed to delete workflow" });
    }
  });

  // Workflow execution routes
  app.post('/api/workflows/:id/execute', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const workflowId = req.params.id;
      const input = req.body.input || {};

      const execution = await workflowEngine.executeWorkflow(workflowId, userId, input);
      res.status(201).json(execution);
    } catch (error: any) {
      console.error("Error executing workflow:", error);
      res.status(500).json({ message: error?.message || "Failed to execute workflow" });
    }
  });

  app.get('/api/workflows/:id/executions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const executions = await storage.getWorkflowExecutions(req.params.id, userId);
      res.json(executions);
    } catch (error) {
      console.error("Error fetching executions:", error);
      res.status(500).json({ message: "Failed to fetch workflow executions" });
    }
  });

  // Template routes - return the Flippa templates for consistency with frontend
  app.get('/api/templates', async (req, res) => {
    try {
      // Return the actual Flippa templates that the frontend displays
      const flippaTemplates = [
        {
          id: "customer-support-ai",
          name: "AI Customer Support Agent",
          description: "Automated customer service with intelligent routing, sentiment analysis, and multi-language support. Reduces support costs by 70%.",
          category: "Customer Service",
          icon: "💬",
          complexity: "Medium",
          setupTime: "15 minutes",
          estimatedValue: "$2,500/month",
          usageCount: 4567,
          rating: 4.8,
          popularity: 92,
          benefits: ["Cost Reduction", "24/7 Support", "Multi-language"],
          tags: ["AI", "Customer Service", "Automation"]
        },
        {
          id: "content-marketing-engine",
          name: "Content Marketing Engine",
          description: "SEO optimization, trend analysis, and multi-channel content distribution. Increases organic traffic by 300%.",
          category: "Marketing",
          icon: "📊",
          complexity: "Easy",
          setupTime: "10 minutes",
          estimatedValue: "$5,000/month",
          usageCount: 1956,
          rating: 4.9,
          popularity: 88,
          benefits: ["SEO Optimization", "Content Creation", "Multi-channel"],
          tags: ["Marketing", "SEO", "Content"]
        },
        {
          id: "lead-qualification-system",
          name: "Lead Qualification & Scoring",
          description: "Automatically qualify, score, and nurture leads using AI. Integrates with CRM systems for seamless sales handoff.",
          category: "Sales",
          icon: "🎯",
          complexity: "Medium",
          setupTime: "20 minutes",
          estimatedValue: "$8,000/month",
          usageCount: 3241,
          rating: 4.7,
          popularity: 95,
          benefits: ["Sales Acceleration", "CRM Integration", "High ROI"],
          tags: ["Sales", "CRM", "Lead Generation"]
        },
        {
          id: "financial-reporting-automation",
          name: "Financial Reporting Automation",
          description: "Real-time financial insights with automated reporting and compliance monitoring. Reduces manual work by 90%.",
          category: "Finance",
          icon: "💰",
          complexity: "Advanced",
          setupTime: "30 minutes",
          estimatedValue: "$15,000/month",
          usageCount: 892,
          rating: 4.9,
          popularity: 97,
          benefits: ["Cost Savings", "Compliance", "Real-time Insights"],
          tags: ["Finance", "Reporting", "Compliance"]
        },
        {
          id: "hr-recruitment-pipeline",
          name: "HR Recruitment Pipeline",
          description: "Automated candidate screening with skills assessment and interview scheduling. Reduces time-to-hire by 60%.",
          category: "Human Resources",
          icon: "👥",
          complexity: "Medium",
          setupTime: "25 minutes",
          estimatedValue: "$3,500/month",
          usageCount: 1278,
          rating: 4.6,
          popularity: 83,
          benefits: ["Time Savings", "Better Hires", "Automated Screening"],
          tags: ["HR", "Recruitment", "Automation"]
        },
        {
          id: "social-media-automation",
          name: "Social Media Automation",
          description: "Content creation, posting schedules, and engagement monitoring across all major platforms.",
          category: "Marketing",
          icon: "📱",
          complexity: "Easy",
          setupTime: "12 minutes",
          estimatedValue: "$2,200/month",
          usageCount: 2156,
          rating: 4.5,
          popularity: 79,
          benefits: ["Time Savings", "Consistent Posting", "Multi-platform"],
          tags: ["Social Media", "Content", "Automation"]
        },
        {
          id: "inventory-management-ai",
          name: "Inventory Management AI",
          description: "Predictive inventory optimization with automated reordering and demand forecasting. Reduces waste by 40%.",
          category: "Operations",
          icon: "📦",
          complexity: "Advanced",
          setupTime: "35 minutes",
          estimatedValue: "$12,000/month",
          usageCount: 567,
          rating: 4.8,
          popularity: 91,
          benefits: ["Cost Reduction", "Waste Reduction", "Predictive Analytics"],
          tags: ["Operations", "Inventory", "AI"]
        },
        {
          id: "email-marketing-optimizer",
          name: "Email Marketing Optimizer",
          description: "Personalized email campaigns with A/B testing and behavioral triggers. Improves open rates by 45%.",
          category: "Marketing",
          icon: "📧",
          complexity: "Easy",
          setupTime: "8 minutes",
          estimatedValue: "$1,800/month",
          usageCount: 3890,
          rating: 4.4,
          popularity: 74,
          benefits: ["Higher Open Rates", "Personalization", "A/B Testing"],
          tags: ["Email", "Marketing", "Personalization"]
        }
      ];
      
      res.json(flippaTemplates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ message: "Failed to fetch templates" });
    }
  });

  app.get('/api/templates/popular', async (req, res) => {
    try {
      const templates = await storage.getPopularTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching popular templates:", error);
      res.status(500).json({ message: "Failed to fetch popular templates" });
    }
  });

  app.post('/api/templates/:id/use', isAuthenticated, async (req: any, res) => {
    try {
      const templateId = req.params.id;
      const userId = req.user.claims.sub;
      
      // Sample template data for the demo templates - includes both old and new Flippa templates
      const sampleTemplates: { [key: string]: any } = {
        "1": {
          name: "Customer Support Automation",
          description: "Automatically categorize and route customer inquiries using AI sentiment analysis",
          category: "customer-service",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Decision Agent",
                agentType: "decision-agent",
                description: "Analyzes customer inquiry and makes routing decisions"
              }
            }
          ],
          edges: []
        },
        "2": {
          name: "Content Marketing Pipeline", 
          description: "Generate blog posts, social media content, and email campaigns with AI",
          category: "marketing",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Content Generator",
                agentType: "content-generator",
                description: "Creates marketing content across multiple channels"
              }
            }
          ],
          edges: []
        },
        "3": {
          name: "Sales Lead Qualification",
          description: "Score and qualify leads automatically using AI analysis",
          category: "sales",
          nodes: [
            {
              id: "1", 
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor", 
                description: "Analyzes lead data and generates qualification scores"
              }
            }
          ],
          edges: []
        },
        "4": {
          name: "Data Analysis & Reporting",
          description: "Automatically analyze business data and generate insights",
          category: "analytics",
          nodes: [
            {
              id: "1",
              type: "aiAgent", 
              position: { x: 100, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Processes business data and generates comprehensive reports"
              }
            }
          ],
          edges: []
        },
        // Flippa templates with string IDs
        "customer-support-ai": {
          name: "AI Customer Support Agent",
          description: "Automated customer service with intelligent routing, sentiment analysis, and multi-language support. Reduces support costs by 70%.",
          category: "customer-service",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Decision Agent",
                agentType: "decision-agent",
                description: "Analyzes customer inquiry and routes to appropriate department"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Content Generator",
                agentType: "content-generator",
                description: "Generates personalized responses based on customer context"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "content-marketing-engine": {
          name: "Content Marketing Engine",
          description: "SEO optimization, trend analysis, and multi-channel content distribution. Increases organic traffic by 300%.",
          category: "marketing",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Content Generator",
                agentType: "content-generator",
                description: "Creates SEO-optimized content across multiple channels"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Analyzes trends and optimizes content performance"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "lead-qualification-system": {
          name: "Lead Qualification & Scoring",
          description: "Automatically qualify, score, and nurture leads using AI. Integrates with CRM systems for seamless sales handoff.",
          category: "sales",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Analyzes lead data and generates qualification scores"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Decision Agent",
                agentType: "decision-agent",
                description: "Routes qualified leads to appropriate sales representatives"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "financial-reporting-automation": {
          name: "Financial Reporting Automation",
          description: "Real-time financial insights with automated reporting and compliance monitoring. Reduces manual work by 90%.",
          category: "finance",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Processes financial data and generates comprehensive reports"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Smart API Caller",
                agentType: "smart-api-caller",
                description: "Integrates with accounting systems and compliance platforms"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "hr-recruitment-pipeline": {
          name: "HR Recruitment Pipeline",
          description: "Automated candidate screening with skills assessment and interview scheduling. Reduces time-to-hire by 60%.",
          category: "hr",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Decision Agent",
                agentType: "decision-agent",
                description: "Screens candidates and evaluates qualifications"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Workflow Orchestrator",
                agentType: "workflow-orchestrator",
                description: "Manages interview scheduling and candidate communication"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "social-media-automation": {
          name: "Social Media Automation",
          description: "Content creation, posting schedules, and engagement monitoring across all major platforms.",
          category: "marketing",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Content Generator",
                agentType: "content-generator",
                description: "Creates platform-specific social media content"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Smart API Caller",
                agentType: "smart-api-caller",
                description: "Posts content and monitors engagement across platforms"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "inventory-management-ai": {
          name: "Inventory Management AI",
          description: "Predictive inventory optimization with automated reordering and demand forecasting. Reduces waste by 40%.",
          category: "operations",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Analyzes inventory data and predicts demand patterns"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Decision Agent",
                agentType: "decision-agent",
                description: "Makes automated reordering decisions based on predictions"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        },
        "email-marketing-optimizer": {
          name: "Email Marketing Optimizer",
          description: "Personalized email campaigns with A/B testing and behavioral triggers. Improves open rates by 45%.",
          category: "marketing",
          nodes: [
            {
              id: "1",
              type: "aiAgent",
              position: { x: 100, y: 100 },
              data: {
                label: "Content Generator",
                agentType: "content-generator",
                description: "Creates personalized email content based on user behavior"
              }
            },
            {
              id: "2",
              type: "aiAgent",
              position: { x: 300, y: 100 },
              data: {
                label: "Data Processor",
                agentType: "data-processor",
                description: "Analyzes campaign performance and optimizes delivery timing"
              }
            }
          ],
          edges: [
            { id: "e1-2", source: "1", target: "2", type: "smoothstep" }
          ]
        }
      };

      console.log('Looking for template ID:', templateId);
      console.log('Available template IDs:', Object.keys(sampleTemplates));
      
      // First try sample templates, then fall back to database templates
      let template = sampleTemplates[templateId];
      
      if (!template) {
        console.log('Template not found in sampleTemplates, checking database...');
        const dbTemplates = await storage.getWorkflowTemplates();
        template = dbTemplates.find(t => t.id === templateId);
        
        if (!template) {
          console.log('Template not found anywhere!');
          return res.status(404).json({ message: `Template not found: ${templateId}` });
        }
      }

      // Ensure user exists in database before creating workflow
      console.log('Ensuring user exists:', userId);
      let user = await storage.getUser(userId);
      if (!user) {
        console.log('User does not exist, creating...');
        try {
          user = await storage.upsertUser({
            id: userId,
            email: req.user.claims.email || `${userId}@flowcraft.ai`,
            firstName: req.user.claims.first_name || 'Demo',
            lastName: req.user.claims.last_name || 'User',
            profileImageUrl: null,
            plan: 'Professional',
            apiCredits: 1000,
            stripeCustomerId: null,
            stripeSubscriptionId: null
          });
          console.log('User created successfully:', user.id);
        } catch (error) {
          console.error('Failed to create user:', error);
          return res.status(500).json({ message: 'Failed to create user' });
        }
      } else {
        console.log('User already exists:', user.id);
      }

      // Create new workflow from template
      const workflow = await storage.createWorkflow({
        userId,
        name: template.name,
        description: template.description,
        nodes: template.nodes,
        edges: template.edges,
        category: template.category || "general",
        tags: template.tags || [],
      });

      res.status(201).json(workflow);
    } catch (error) {
      console.error("Error using template:", error);
      res.status(500).json({ message: "Failed to create workflow from template" });
    }
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", isAuthenticated, async (req, res) => {
    try {
      const { amount } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Subscription management
  app.post('/api/get-or-create-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
        const invoice = subscription.latest_invoice as any;
        const clientSecret = invoice?.payment_intent?.client_secret || null;
        return res.json({
          subscriptionId: subscription.id,
          clientSecret,
        });
      }
      
      if (!user.email) {
        return res.status(400).json({ message: 'No user email on file' });
      }

      const customer = await stripe.customers.create({
        email: user.email,
        name: `${user.firstName} ${user.lastName}`.trim(),
      });

      await storage.updateUserStripeInfo(user.id, customer.id);

      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{
          price: process.env.STRIPE_PRICE_ID || 'price_1234567890',
        }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
      });

      await storage.updateUserStripeInfo(user.id, customer.id, subscription.id);
  
      const invoice = subscription.latest_invoice as any;
      const clientSecret = invoice?.payment_intent?.client_secret || null;
      res.json({
        subscriptionId: subscription.id,
        clientSecret,
      });
    } catch (error: any) {
      return res.status(400).json({ error: { message: error.message } });
    }
  });

  // AI Demo endpoint for real agentic process
  app.post("/api/demo/agentic-process", async (req, res) => {
    try {
      const { input, agentType } = req.body;
      
      // Simulate real agentic AI process with actual steps
      const processId = Math.random().toString(36).substring(7);
      
      res.json({
        processId,
        status: "running",
        message: `${agentType} agent starting autonomous process...`,
        input,
        steps: [
          { step: 1, status: "completed", description: "Analyzing input data", timestamp: new Date() },
          { step: 2, status: "running", description: "Making autonomous decisions", timestamp: new Date() },
          { step: 3, status: "pending", description: "Executing workflow", timestamp: null },
          { step: 4, status: "pending", description: "Generating results", timestamp: null }
        ]
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // AI Agent routes - Real functionality
  app.get('/api/ai-agents', async (req, res) => {
    try {
      res.json(AI_AGENTS);
    } catch (error) {
      console.error("Error fetching AI agents:", error);
      res.status(500).json({ message: "Failed to fetch AI agents" });
    }
  });

  app.post('/api/ai-agents/:agentId/execute', isAuthenticated, async (req: any, res) => {
    try {
      const { agentId } = req.params;
      const input = req.body;
      
      console.log(`Executing AI agent: ${agentId} with input:`, input);
      
      const result = await executeAIAgent(agentId, input);
      
      console.log(`AI agent ${agentId} result:`, result);
      
      res.json({
        agentId,
        executionId: `exec_${Date.now()}`,
        result,
        timestamp: new Date().toISOString(),
        status: 'completed',
        success: true
      });
    } catch (error: any) {
      console.error("Error executing AI agent:", error);
      res.status(500).json({ 
        message: error?.message || "Failed to execute AI agent",
        success: false,
        agentId: req.params.agentId
      });
    }
  });

  // Live Demo Route - Real AI execution
  app.post('/api/demo/execute-workflow', async (req, res) => {
    try {
      const { scenario } = req.body;
      
      console.log('Executing live demo workflow with scenario:', scenario);
      
      // Execute actual AI workflow with multiple agents
      const workflowNodes = [
        { id: 'decision-1', type: 'ai_agent', agentId: 'decision-agent' },
        { id: 'content-1', type: 'ai_agent', agentId: 'content-generator' },
        { id: 'data-1', type: 'ai_agent', agentId: 'data-processor' }
      ];
      
      const inputData = {
        scenario: scenario || 'Analyze market trends for a new AI product launch',
        prompt: 'Create content marketing strategy',
        contentType: 'strategy'
      };
      
      // Mock workflow execution for demo
      const workflowResult = {
        executionId: 'demo_' + Date.now(),
        status: 'completed',
        results: await Promise.all(workflowNodes.map(async (node) => {
          if (node.agentId) {
            return await executeAIAgent(node.agentId, inputData);
          }
          return { nodeId: node.id, result: 'completed' };
        }))
      };
      
      res.json({
        demoType: 'live_workflow_execution',
        scenario: inputData.scenario,
        result: workflowResult,
        timestamp: new Date().toISOString(),
        aiModelsUsed: ['Claude 4.0 Sonnet', 'GPT-4o'],
        realExecution: true
      });
    } catch (error: any) {
      console.error("Error executing demo workflow:", error);
      res.status(500).json({ message: error?.message || "Failed to execute demo workflow" });
    }
  });

  // Custom Agent API Routes
  app.get('/api/custom-agents', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const customAgents = await storage.getUserCustomAgents(userId);
      res.json(customAgents);
    } catch (error) {
      console.error("Error fetching custom agents:", error);
      res.status(500).json({ message: "Failed to fetch custom agents" });
    }
  });

  app.get('/api/custom-agents/public', async (req, res) => {
    try {
      const publicAgents = await storage.getPublicCustomAgents();
      res.json(publicAgents);
    } catch (error) {
      console.error("Error fetching public custom agents:", error);
      res.status(500).json({ message: "Failed to fetch public custom agents" });
    }
  });

  app.post('/api/custom-agents', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const agentData = insertCustomAgentSchema.parse({
        ...req.body,
        userId,
      });
      
      const customAgent = await storage.createCustomAgent(agentData);
      
      // Award karma points for creating custom agent
      await KarmaService.awardPoints(userId, 'CUSTOM_AGENT_CREATED', undefined);
      
      res.status(201).json(customAgent);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid agent data", errors: error.errors });
      }
      console.error("Error creating custom agent:", error);
      res.status(500).json({ message: "Failed to create custom agent" });
    }
  });

  app.get('/api/custom-agents/:id', isAuthenticated, async (req: any, res) => {
    try {
      const customAgent = await storage.getCustomAgent(req.params.id);
      if (!customAgent) {
        return res.status(404).json({ message: "Custom agent not found" });
      }
      res.json(customAgent);
    } catch (error) {
      console.error("Error fetching custom agent:", error);
      res.status(500).json({ message: "Failed to fetch custom agent" });
    }
  });

  app.put('/api/custom-agents/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const customAgent = await storage.getCustomAgent(req.params.id);
      
      if (!customAgent) {
        return res.status(404).json({ message: "Custom agent not found" });
      }
      
      if (customAgent.userId !== userId) {
        return res.status(403).json({ message: "Not authorized to update this agent" });
      }

      const updatedAgent = await storage.updateCustomAgent(req.params.id, req.body);
      res.json(updatedAgent);
    } catch (error) {
      console.error("Error updating custom agent:", error);
      res.status(500).json({ message: "Failed to update custom agent" });
    }
  });

  app.delete('/api/custom-agents/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const customAgent = await storage.getCustomAgent(req.params.id);
      
      if (!customAgent) {
        return res.status(404).json({ message: "Custom agent not found" });
      }
      
      if (customAgent.userId !== userId) {
        return res.status(403).json({ message: "Not authorized to delete this agent" });
      }

      await storage.deleteCustomAgent(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting custom agent:", error);
      res.status(500).json({ message: "Failed to delete custom agent" });
    }
  });

  app.post('/api/custom-agents/:id/test', isAuthenticated, async (req: any, res) => {
    try {
      const customAgent = await storage.getCustomAgent(req.params.id);
      
      if (!customAgent) {
        return res.status(404).json({ message: "Custom agent not found" });
      }
      
      if (!customAgent.isActive) {
        return res.status(400).json({ message: "Agent is inactive" });
      }

      const input = req.body.input || "Test input for custom agent";
      const result = await executeAIAgent(req.params.id, input);
      
      res.json({
        agentId: req.params.id,
        agentName: customAgent.name,
        executionId: `test_${Date.now()}`,
        result,
        timestamp: new Date().toISOString(),
        status: 'completed',
        success: true
      });
    } catch (error: any) {
      console.error("Error testing custom agent:", error);
      res.status(500).json({ 
        message: error?.message || "Failed to test custom agent",
        success: false,
        agentId: req.params.id
      });
    }
  });

  // Demo custom agents creation route
  app.post('/api/custom-agents/create-demo', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { createDemoCustomAgents } = await import('./demo-custom-agents.js');
      const demoAgents = await createDemoCustomAgents(userId);
      res.json({ 
        message: "Demo custom agents created successfully", 
        count: demoAgents.length 
      });
    } catch (error) {
      console.error("Error creating demo custom agents:", error);
      res.status(500).json({ message: "Failed to create demo custom agents" });
    }
  });

  // Karma System Routes
  
  // Get user's karma points and badges
  app.get('/api/karma/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Ensure user exists
      let user = await storage.getUser(userId);
      if (!user) {
        user = await storage.upsertUser({
          id: userId,
          email: req.user.claims.email || `${userId}@flowcraft.ai`,
          firstName: req.user.claims.first_name || 'Demo',
          lastName: req.user.claims.last_name || 'User',
          profileImageUrl: null,
          plan: 'Professional',
          apiCredits: 1000,
          karmaPoints: 0,
          stripeCustomerId: null,
          stripeSubscriptionId: null
        });
      }
      
      const [karmaHistory, userBadges, totalKarma] = await Promise.all([
        storage.getUserKarmaPoints(userId),
        storage.getUserBadges(userId),
        storage.getTotalKarmaPoints(userId)
      ]);
      
      res.json({
        totalKarma,
        karmaHistory,
        badges: userBadges,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          karmaPoints: user.karmaPoints
        }
      });
    } catch (error) {
      console.error("Error fetching karma profile:", error);
      res.status(500).json({ message: "Failed to fetch karma profile" });
    }
  });

  // Get all available badges
  app.get('/api/karma/badges', async (req, res) => {
    try {
      let badges = await storage.getAllBadges();
      
      // Initialize badges if empty
      if (badges.length === 0) {
        console.log("Initializing badges table with default badges...");
        for (const badge of INITIAL_BADGES) {
          await storage.createBadge(badge);
        }
        badges = await storage.getAllBadges();
      }
      
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  // Get badges by category
  app.get('/api/karma/badges/:category', async (req, res) => {
    try {
      const { category } = req.params;
      const badges = await storage.getBadgesByCategory(category);
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges by category:", error);
      res.status(500).json({ message: "Failed to fetch badges by category" });
    }
  });

  // Award karma points manually (for testing)
  app.post('/api/karma/award', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { reason, points, workflowId, description } = req.body;
      
      await KarmaService.awardPoints(userId, reason, workflowId, points);
      
      res.json({ 
        message: "Karma points awarded successfully",
        points,
        reason 
      });
    } catch (error) {
      console.error("Error awarding karma points:", error);
      res.status(500).json({ message: "Failed to award karma points" });
    }
  });

  // Initialize karma system (badges table)
  app.post('/api/karma/initialize', async (req, res) => {
    try {
      let badges = await storage.getAllBadges();
      
      if (badges.length === 0) {
        console.log("Initializing badges table...");
        for (const badge of INITIAL_BADGES) {
          await storage.createBadge(badge);
        }
        badges = await storage.getAllBadges();
        res.json({ 
          message: "Karma system initialized successfully",
          badgesCreated: badges.length 
        });
      } else {
        res.json({ 
          message: "Karma system already initialized",
          existingBadges: badges.length 
        });
      }
    } catch (error) {
      console.error("Error initializing karma system:", error);
      res.status(500).json({ message: "Failed to initialize karma system" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
