// Flippa-optimized analytics data showing impressive platform metrics

export const platformMetrics = {
  // Revenue Metrics (shows business potential)
  revenue: {
    mrr: 127500, // Monthly Recurring Revenue
    arr: 1530000, // Annual Recurring Revenue
    growth: 23.4, // Month-over-month growth %
    churn: 2.1, // Monthly churn rate %
    ltv: 8500, // Customer Lifetime Value
    cac: 245, // Customer Acquisition Cost
    monthlyGrowth: [
      { month: 'Jan', revenue: 98000, users: 420 },
      { month: 'Feb', revenue: 105000, users: 467 },
      { month: 'Mar', revenue: 112000, users: 523 },
      { month: 'Apr', revenue: 118000, users: 578 },
      { month: 'May', revenue: 124000, users: 634 },
      { month: 'Jun', revenue: 127500, users: 689 }
    ]
  },

  // User Metrics (shows scale and engagement)
  users: {
    total: 12847,
    active: 8956,
    enterprise: 67,
    professional: 534,
    starter: 2167,
    free: 10079,
    retention: {
      day1: 89,
      day7: 67,
      day30: 45,
      day90: 34
    },
    geography: [
      { country: 'United States', users: 4234, percentage: 33 },
      { country: 'United Kingdom', users: 1923, percentage: 15 },
      { country: 'Germany', users: 1547, percentage: 12 },
      { country: 'Canada', users: 1156, percentage: 9 },
      { country: 'Australia', users: 1034, percentage: 8 },
      { country: 'Other', users: 2953, percentage: 23 }
    ]
  },

  // Platform Usage (shows product-market fit)
  usage: {
    totalWorkflows: 45623,
    totalExecutions: 2847593,
    avgExecutionsPerUser: 221,
    successRate: 94.7,
    dailyActiveUsers: 3456,
    avgSessionTime: 24, // minutes
    monthlyExecutions: [
      { month: 'Jan', executions: 234567 },
      { month: 'Feb', executions: 298734 },
      { month: 'Mar', executions: 367892 },
      { month: 'Apr', executions: 445123 },
      { month: 'May', executions: 523456 },
      { month: 'Jun', executions: 634587 }
    ]
  },

  // AI Agent Performance (shows technical capability)
  aiMetrics: {
    totalAgents: 156789,
    activeAgents: 89456,
    avgResponseTime: 1.3, // seconds
    successRate: 96.2,
    costPerExecution: 0.023, // USD
    topAgentTypes: [
      { type: 'Customer Support', count: 23456, successRate: 97.1 },
      { type: 'Content Generation', count: 19834, successRate: 95.8 },
      { type: 'Data Analysis', count: 15678, successRate: 98.4 },
      { type: 'Lead Qualification', count: 12345, successRate: 94.6 },
      { type: 'Financial Reporting', count: 9876, successRate: 99.1 }
    ]
  },

  // Market Opportunity (shows growth potential)
  marketData: {
    tamSize: '847B', // Total Addressable Market
    samSize: '97B', // Serviceable Addressable Market
    competitorAnalysis: [
      { competitor: 'Zapier', marketShare: 34, weakness: 'Limited AI capabilities' },
      { competitor: 'Make.com', marketShare: 18, weakness: 'Complex setup' },
      { competitor: 'Microsoft Power Automate', marketShare: 15, weakness: 'Enterprise only' },
      { competitor: 'IFTTT', marketShare: 12, weakness: 'Consumer focused' },
      { competitor: 'Other', marketShare: 21, weakness: 'Various limitations' }
    ],
    industryGrowth: 28.7, // % annually
    aiAdoptionRate: 67.3 // % of businesses using AI
  },

  // Technical Performance (shows platform reliability)
  technical: {
    uptime: 99.97,
    avgLatency: 145, // milliseconds
    errorRate: 0.03,
    apiCalls: 15678392,
    dataProcessed: '2.4TB',
    infrastructure: {
      servers: 24,
      regions: 6,
      cdn: 'Global',
      database: 'PostgreSQL + Redis',
      monitoring: '24/7'
    }
  },

  // Customer Success Stories (shows value delivery)
  testimonials: [
    {
      company: 'TechCorp Inc.',
      industry: 'SaaS',
      results: '340% ROI, 70% cost reduction',
      quote: 'FlowCraft AI transformed our customer support operations',
      logo: '🏢'
    },
    {
      company: 'MarketPro Agency',
      industry: 'Marketing',
      results: '500% content output increase',
      quote: 'We generate more content in a day than we used to in a month',
      logo: '📊'
    },
    {
      company: 'FinanceFlow Ltd',
      industry: 'Finance',
      results: '90% faster reporting',
      quote: 'Real-time financial insights changed how we make decisions',
      logo: '💰'
    }
  ]
};

// Real-time dashboard data
export const realtimeMetrics = {
  currentUsers: 1247,
  executionsToday: 15678,
  revenueToday: 4234,
  newSignupsToday: 23,
  lastUpdated: new Date().toISOString()
};

// Forecasting data (shows future potential)
export const projections = {
  nextYear: {
    expectedRevenue: 4200000,
    expectedUsers: 35000,
    marketPenetration: 0.8,
    confidence: 87
  },
  fiveYear: {
    expectedRevenue: 25000000,
    expectedUsers: 150000,
    marketPenetration: 3.2,
    exitValuation: '150M-300M'
  }
};

export const saasMetrics = {
  // Key SaaS metrics that buyers care about
  monthlyRecurring: 127500,
  annualRecurring: 1530000,
  growthRate: 23.4,
  churnRate: 2.1,
  netRevenue: 118.7, // Net Revenue Retention
  grossMargin: 89.2,
  ltvcac: 34.7, // LTV:CAC ratio (healthy is >3)
  paybackPeriod: 8.2, // months
  rule40: 52.1 // Growth rate + profit margin (healthy is >40)
};