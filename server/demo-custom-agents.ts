// Demo custom agents creation script
import { storage } from './storage.js';
import { customAgents } from '../shared/schema.js';
import { eq } from 'drizzle-orm';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export async function createDemoCustomAgents(userId: string) {
  console.log('Creating demo custom agents for user:', userId);

  const demoAgents = [
    {
      name: 'Email Campaign Writer',
      description: 'Crafts compelling email marketing campaigns with high conversion rates',
      type: 'content',
      model: 'openai',
      promptTemplate: `You are an expert email marketing copywriter. Create a compelling email campaign for the following: {input}

Your email should include:
1. An attention-grabbing subject line
2. Engaging opening that connects with the reader
3. Clear value proposition
4. Persuasive body content with benefits
5. Strong call-to-action
6. Professional closing

Keep the tone conversational yet professional, and optimize for mobile reading.`,
      color: 'bg-green-500',
      isPublic: true,
      usageCount: 0,
      metadata: {
        category: 'Marketing',
        tags: ['email', 'marketing', 'copywriting']
      }
    },
    {
      name: 'Legal Document Analyzer',
      description: 'Reviews contracts and legal documents for key terms and risks',
      type: 'analyzer',
      model: 'anthropic',
      promptTemplate: `You are an experienced corporate lawyer specializing in contract analysis. Review the following document: {input}

Provide a comprehensive analysis including:
1. Executive Summary of key terms
2. Important dates and deadlines
3. Financial obligations and liabilities
4. Potential risks and red flags
5. Favorable terms and protections
6. Recommendations for negotiation points

Use clear, non-legal language where possible while maintaining accuracy.`,
      color: 'bg-blue-500',
      isPublic: true,
      usageCount: 0,
      metadata: {
        category: 'Legal',
        tags: ['legal', 'contracts', 'analysis']
      }
    },
    {
      name: 'Social Media Trend Analyst',
      description: 'Analyzes social media trends and creates viral content strategies',
      type: 'analyzer',
      model: 'gemini',
      promptTemplate: `You are a social media trend expert and viral content strategist. Analyze the following topic or content: {input}

Provide insights on:
1. Current trending angles related to this topic
2. Optimal posting times and platforms
3. Hashtag recommendations with reach potential
4. Content format suggestions (video, carousel, etc.)
5. Engagement tactics and hooks
6. Viral potential score (1-10) with reasoning

Focus on actionable strategies for maximum reach and engagement.`,
      color: 'bg-purple-500',
      isPublic: true,
      usageCount: 0,
      metadata: {
        category: 'Social Media',
        tags: ['social', 'trends', 'viral', 'marketing']
      }
    },
    {
      name: 'Code Review Expert',
      description: 'Performs thorough code reviews with security and performance focus',
      type: 'developer',
      model: 'openai',
      promptTemplate: `You are a senior software architect with expertise in code quality, security, and performance. Review the following code: {input}

Analyze and provide feedback on:
1. Code quality and readability
2. Potential bugs or logic errors
3. Security vulnerabilities
4. Performance optimizations
5. Best practices and design patterns
6. Suggested refactoring with examples

Provide specific, actionable feedback with code examples where applicable.`,
      color: 'bg-yellow-500',
      isPublic: false,
      usageCount: 0,
      metadata: {
        category: 'Development',
        tags: ['code', 'review', 'security', 'performance']
      }
    },
    {
      name: 'Financial Report Generator',
      description: 'Creates comprehensive financial reports and investment analyses',
      type: 'generator',
      model: 'anthropic',
      promptTemplate: `You are a certified financial analyst with expertise in financial reporting and investment analysis. Based on the following data: {input}

Generate a professional financial report including:
1. Executive financial summary
2. Key performance indicators (KPIs)
3. Trend analysis with insights
4. Risk assessment
5. Investment recommendations
6. Future outlook and projections

Use clear visualizations descriptions and ensure all calculations are accurate.`,
      color: 'bg-emerald-500',
      isPublic: false,
      usageCount: 0,
      metadata: {
        category: 'Finance',
        tags: ['finance', 'reports', 'analysis', 'investment']
      }
    },
    {
      name: 'Customer Success Agent',
      description: 'Handles customer inquiries with empathy and solution-focused approach',
      type: 'support',
      model: 'gemini',
      promptTemplate: `You are an experienced customer success specialist known for turning frustrated customers into brand advocates. Handle this customer inquiry: {input}

Your response should:
1. Acknowledge the customer's concern with empathy
2. Apologize if appropriate (without admitting fault unnecessarily)
3. Provide a clear, step-by-step solution
4. Offer additional help or alternatives
5. End with a positive note that reinforces value
6. Maintain a friendly, professional tone throughout

Aim to resolve the issue completely while exceeding expectations.`,
      color: 'bg-pink-500',
      isPublic: true,
      usageCount: 0,
      metadata: {
        category: 'Customer Service',
        tags: ['support', 'customer', 'service']
      }
    }
  ];

  try {
    // First, delete any existing demo agents for this user
    await db.delete(customAgents).where(eq(customAgents.userId, userId));

    // Insert new demo agents
    const insertedAgents = await db.insert(customAgents).values(
      demoAgents.map(agent => ({
        ...agent,
        userId,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
    ).returning();

    console.log(`Created ${insertedAgents.length} demo custom agents`);
    return insertedAgents;
  } catch (error) {
    console.error('Error creating demo custom agents:', error);
    throw error;
  }
}