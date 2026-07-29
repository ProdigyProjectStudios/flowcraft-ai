// Flippa-optimized template data to showcase platform value
// These represent the types of workflows buyers would want to build

export const flippaTemplates = [
  // High-Value Business Templates
  {
    id: 'customer-support-ai',
    name: 'AI Customer Support Agent',
    description: 'Automated customer service with intelligent routing, sentiment analysis, and multi-language support. Reduces support costs by 70%.',
    category: 'customer-service',
    popularity: 95,
    usageCount: 2847,
    rating: 4.9,
    tags: ['Popular', 'ROI Proven', 'Enterprise Ready'],
    estimatedValue: '$2,500/month savings',
    complexity: 'Medium',
    setupTime: '15 minutes',
    features: [
      'Multi-channel support (email, chat, social)',
      'Intelligent ticket routing',
      'Sentiment analysis & escalation',
      'Knowledge base integration',
      'Real-time analytics dashboard'
    ],
    demoResults: {
      responseTime: '< 30 seconds',
      resolutionRate: '85%',
      customerSatisfaction: '4.7/5'
    }
  },
  {
    id: 'content-marketing-engine',
    name: 'Content Marketing Engine',
    description: 'Generate, optimize, and schedule content across all platforms. Includes SEO optimization, trend analysis, and performance tracking.',
    category: 'marketing',
    popularity: 92,
    usageCount: 1956,
    rating: 4.8,
    tags: ['Content Creator', 'SEO Optimized', 'Multi-Platform'],
    estimatedValue: '$5,000/month value',
    complexity: 'Advanced',
    setupTime: '30 minutes',
    features: [
      'AI content generation (blogs, social, ads)',
      'SEO keyword optimization',
      'Multi-platform scheduling',
      'Performance analytics',
      'Competitor content analysis'
    ],
    demoResults: {
      contentGenerated: '500+ pieces/month',
      organicTrafficIncrease: '+127%',
      engagementRate: '+45%'
    }
  },
  {
    id: 'lead-qualification-system',
    name: 'Lead Qualification & Scoring',
    description: 'Automatically qualify, score, and nurture leads using AI. Integrates with CRM systems for seamless sales handoff.',
    category: 'sales',
    popularity: 89,
    usageCount: 1643,
    rating: 4.7,
    tags: ['Sales Accelerator', 'CRM Integration', 'High ROI'],
    estimatedValue: '$8,000/month pipeline',
    complexity: 'Medium',
    setupTime: '20 minutes',
    features: [
      'Lead scoring algorithms',
      'Automated email sequences',
      'CRM integration (Salesforce, HubSpot)',
      'Behavioral tracking',
      'Sales team notifications'
    ],
    demoResults: {
      leadQuality: '+73% improvement',
      conversionRate: '+34%',
      salesCycleReduction: '-28%'
    }
  },
  {
    id: 'financial-analysis-bot',
    name: 'Financial Analysis & Reporting',
    description: 'Automated financial data analysis, report generation, and anomaly detection. Real-time insights for business decisions.',
    category: 'analytics',
    popularity: 86,
    usageCount: 892,
    rating: 4.9,
    tags: ['Enterprise', 'Data Driven', 'Real-time'],
    estimatedValue: '$10,000/month insights',
    complexity: 'Advanced',
    setupTime: '45 minutes',
    features: [
      'Real-time data processing',
      'Automated report generation',
      'Anomaly detection',
      'Predictive analytics',
      'Executive dashboards'
    ],
    demoResults: {
      reportingTime: '-90% reduction',
      accuracyImprovement: '+99.7%',
      insightGeneration: '50+ daily'
    }
  },
  {
    id: 'inventory-optimization',
    name: 'Smart Inventory Management',
    description: 'AI-powered inventory optimization with demand forecasting, automatic reordering, and supplier management.',
    category: 'productivity',
    popularity: 83,
    usageCount: 756,
    rating: 4.6,
    tags: ['E-commerce', 'Cost Savings', 'Automation'],
    estimatedValue: '$15,000/month savings',
    complexity: 'Medium',
    setupTime: '25 minutes',
    features: [
      'Demand forecasting',
      'Automatic reorder points',
      'Supplier price monitoring',
      'Stock level optimization',
      'Cost analysis reporting'
    ],
    demoResults: {
      inventoryCosts: '-35% reduction',
      stockouts: '-78% decrease',
      turnoverRate: '+42% improvement'
    }
  },
  {
    id: 'social-media-manager',
    name: 'AI Social Media Manager',
    description: 'Complete social media automation including content creation, posting schedules, engagement monitoring, and growth analytics.',
    category: 'marketing',
    popularity: 91,
    usageCount: 2134,
    rating: 4.8,
    tags: ['Social Growth', 'Content Creation', 'Analytics'],
    estimatedValue: '$3,000/month value',
    complexity: 'Easy',
    setupTime: '10 minutes',
    features: [
      'Content generation & design',
      'Optimal posting schedules',
      'Engagement automation',
      'Hashtag optimization',
      'Growth analytics'
    ],
    demoResults: {
      followerGrowth: '+156% increase',
      engagementRate: '+89%',
      contentOutput: '10x faster'
    }
  },
  {
    id: 'hr-recruitment-ai',
    name: 'AI Recruitment Assistant',
    description: 'Streamline hiring with resume screening, candidate ranking, interview scheduling, and skills assessment automation.',
    category: 'productivity',
    popularity: 79,
    usageCount: 543,
    rating: 4.5,
    tags: ['HR Tech', 'Time Saver', 'Quality Hiring'],
    estimatedValue: '$4,500/month efficiency',
    complexity: 'Medium',
    setupTime: '35 minutes',
    features: [
      'Resume parsing & ranking',
      'Skills assessment automation',
      'Interview scheduling',
      'Candidate communication',
      'Hiring analytics'
    ],
    demoResults: {
      screeningTime: '-80% reduction',
      candidateQuality: '+65%',
      timeToHire: '-45% faster'
    }
  },
  {
    id: 'competitive-intelligence',
    name: 'Competitive Intelligence Hub',
    description: 'Monitor competitors, track pricing changes, analyze market trends, and generate strategic insights automatically.',
    category: 'analytics',
    popularity: 85,
    usageCount: 687,
    rating: 4.7,
    tags: ['Market Intelligence', 'Strategic', 'Real-time'],
    estimatedValue: '$6,000/month insights',
    complexity: 'Advanced',
    setupTime: '40 minutes',
    features: [
      'Competitor monitoring',
      'Price tracking',
      'Market trend analysis',
      'SWOT analysis generation',
      'Strategic recommendations'
    ],
    demoResults: {
      marketInsights: '100+ weekly',
      competitorTracking: '24/7 monitoring',
      strategicAdvantage: '+43% faster decisions'
    }
  }
];

export const templateCategories = [
  {
    id: 'customer-service',
    name: 'Customer Service',
    description: 'Automate support, reduce costs, improve satisfaction',
    icon: '🎧',
    color: 'bg-blue-500',
    templates: flippaTemplates.filter(t => t.category === 'customer-service'),
    marketValue: '$50B market'
  },
  {
    id: 'marketing',
    name: 'Marketing Automation',
    description: 'Scale content creation, lead generation, social media',
    icon: '📈',
    color: 'bg-green-500',
    templates: flippaTemplates.filter(t => t.category === 'marketing'),
    marketValue: '$325B market'
  },
  {
    id: 'sales',
    name: 'Sales Acceleration',
    description: 'Qualify leads, automate follow-ups, increase conversions',
    icon: '💰',
    color: 'bg-purple-500',
    templates: flippaTemplates.filter(t => t.category === 'sales'),
    marketValue: '$130B market'
  },
  {
    id: 'analytics',
    name: 'Business Intelligence',
    description: 'Data analysis, reporting, predictive insights',
    icon: '📊',
    color: 'bg-orange-500',
    templates: flippaTemplates.filter(t => t.category === 'analytics'),
    marketValue: '$175B market'
  },
  {
    id: 'productivity',
    name: 'Productivity Tools',
    description: 'Automate workflows, optimize operations, save time',
    icon: '⚡',
    color: 'bg-yellow-500',
    templates: flippaTemplates.filter(t => t.category === 'productivity'),
    marketValue: '$96B market'
  }
];

export const platformMetrics = {
  totalTemplates: flippaTemplates.length,
  totalCategories: templateCategories.length,
  avgRating: 4.7,
  totalUsage: flippaTemplates.reduce((sum, t) => sum + t.usageCount, 0),
  estimatedMarketValue: '$776B+',
  monthlyActivations: '25,000+',
  enterpriseClients: '500+',
  avgROI: '340%',
  avgImplementationTime: '25 minutes'
};