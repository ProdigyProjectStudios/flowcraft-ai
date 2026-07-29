import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, Zap, Bot, Workflow, Database, Globe, Shield, BarChart, Users, Cog, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function Features() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Brain,
      title: "Decision Agent",
      description: "Autonomous decision-making AI with confidence scoring and reasoning",
      benefits: ["Real-time decision making", "Confidence scoring", "Explainable AI"]
    },
    {
      icon: Zap,
      title: "Data Processor",
      description: "Advanced data analysis with insights and actionable recommendations",
      benefits: ["Automated analysis", "Pattern recognition", "Smart insights"]
    },
    {
      icon: Bot,
      title: "Content Generator",
      description: "Context-aware content creation with multiple variations",
      benefits: ["Multi-format content", "Brand consistency", "SEO optimization"]
    },
    {
      icon: Workflow,
      title: "Workflow Orchestrator",
      description: "Complex workflow management with intelligent resource allocation",
      benefits: ["Auto-scaling", "Error recovery", "Performance optimization"]
    },
    {
      icon: Database,
      title: "Smart API Caller",
      description: "Intelligent API integration with error handling and retries",
      benefits: ["Auto-retry logic", "Rate limiting", "Error handling"]
    },
    {
      icon: Globe,
      title: "Web Automation",
      description: "Automated web scraping and data extraction workflows",
      benefits: ["Multi-site support", "Dynamic content", "Anti-detection"]
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with encryption and compliance features",
      benefits: ["End-to-end encryption", "SOC 2 compliance", "Audit trails"]
    },
    {
      icon: BarChart,
      title: "Advanced Analytics",
      description: "Real-time monitoring and performance analytics dashboard",
      benefits: ["Live monitoring", "Performance metrics", "Custom reports"]
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Multi-user workspaces with role-based access control",
      benefits: ["Role management", "Shared workflows", "Team analytics"]
    }
  ];

  return (
    <div className="min-h-screen bg-black relative">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-900/50 to-black"></div>
      
      {/* Simple Back Button */}
      <div className="relative z-50 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="text-neutral-300 hover:text-white transition-colors duration-200 p-2"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 mb-4 px-4 py-2 text-sm font-semibold">
            <Cog className="w-4 h-4 mr-2" />
            Platform Features
          </Badge>

          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
              Powerful Features
            </span>
            <br />
            <span className="text-white">
              Built for Scale
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive suite of AI-powered features that make FlowCraft AI
            the most advanced workflow automation platform available.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={feature.title} className="bg-white/5 border-white/20 text-white h-full hover:bg-white/10 transition-colors duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white mb-2">{feature.title}</CardTitle>
                <CardDescription className="text-neutral-300">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-neutral-200">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white/5 border border-white/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Workflow?
            </h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Join thousands of businesses already automating their processes with FlowCraft AI.
              Start your free trial today and experience the power of agentic AI.
            </p>
            <Button 
              size="lg"
              onClick={() => window.location.href = "/api/login"}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-8 py-3 text-lg font-semibold"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}