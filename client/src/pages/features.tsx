import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, Zap, Bot, Workflow, Database, Globe, Shield, BarChart, Users, Cog, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import MinimalParticles from "@/components/effects/minimal-particles";
import GlassEffect from "@/components/effects/glass-effect";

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
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Premium Background */}
      <div className="absolute inset-0 gradient-mesh"></div>
      <MinimalParticles particleCount={5} className="opacity-30" />
      


      {/* Simple Back Button */}
      <div className="relative z-50 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="text-neutral-300 hover:text-white transition-colors p-2"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-16">
          <div className="mb-6">
            <Badge className="gradient-secondary text-white border-0 mb-4 px-4 py-2 text-sm font-semibold glow-secondary">
              <Cog className="w-4 h-4 mr-2" />
              Platform Features
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            <span className="text-gradient-primary text-glow">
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
            <div key={feature.title}>
              <GlassEffect>
                <Card className="glass-card border-white/20 text-white h-full transition-all duration-200 hover:scale-105">
                  <CardHeader>
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-white mb-2">{feature.title}</CardTitle>
                    <CardDescription className="text-neutral-300 mb-4">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-sm text-neutral-300">
                          <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </GlassEffect>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Experience These Features?
            </h2>
            <p className="text-base md:text-lg text-neutral-300 mb-8">
              Start building with our powerful AI agents today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setLocation("/demo")}
                className="btn-premium text-base md:text-lg px-6 md:px-8 py-3"
              >
                Watch Demo
              </Button>
              <Button 
                size="lg" 
                onClick={() => window.location.href = "/api/login"}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-3"
              >
                Start Building
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}