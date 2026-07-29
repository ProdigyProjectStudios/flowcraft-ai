import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Play, ArrowLeft, Brain, Zap, Bot, Workflow, Database, Globe, CheckCircle, Clock, Menu, X } from "lucide-react";
import GlassEffect from "@/components/effects/glass-effect";
import MinimalParticles from "@/components/effects/minimal-particles";
import { useLocation } from "wouter";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Demo() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const demoFeatures = [
    {
      icon: Brain,
      title: "Decision Agent",
      description: "Watch as AI autonomously makes complex decisions with confidence scoring",
      color: "text-blue-400"
    },
    {
      icon: Zap,
      title: "Data Processor",
      description: "See real-time data analysis with insights and recommendations",
      color: "text-purple-400"
    },
    {
      icon: Bot,
      title: "Content Generator",
      description: "Experience context-aware content creation with multiple variations",
      color: "text-green-400"
    },
    {
      icon: Workflow,
      title: "Workflow Orchestrator",
      description: "Complex workflow management with resource allocation",
      color: "text-orange-400"
    },
    {
      icon: Database,
      title: "Smart API Caller",
      description: "Intelligent API integration with error handling and retries",
      color: "text-pink-400"
    },
    {
      icon: Globe,
      title: "Web Automation",
      description: "Automated web scraping and data extraction workflows",
      color: "text-cyan-400"
    }
  ];

  const [demoRunning, setDemoRunning] = useState(false);
  const [demoResults, setDemoResults] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleStartDemo = async () => {
    setDemoRunning(true);
    setDemoResults(null);
    
    try {
      const response = await fetch("/api/demo/agentic-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: "Analyze customer data and generate insights",
          agentType: "Decision Agent"
        })
      });
      
      const result = await response.json();
      setDemoResults(result);
      
      // Simulate real-time updates
      setTimeout(() => {
        setDemoResults((prev: any) => ({
          ...prev,
          steps: prev.steps.map((step: any, idx: number) => 
            idx === 1 ? { ...step, status: "completed" } :
            idx === 2 ? { ...step, status: "running", timestamp: new Date() } : step
          )
        }));
      }, 2000);
      
      setTimeout(() => {
        setDemoResults((prev: any) => ({
          ...prev,
          status: "completed",
          message: "Decision Agent completed autonomous analysis with 94% confidence",
          steps: prev.steps.map((step: any, idx: number) => 
            idx <= 3 ? { ...step, status: "completed", timestamp: new Date() } : step
          ),
          results: {
            confidence: 94,
            decision: "Recommend Product A for customer segment B",
            reasoning: "Based on purchase history and behavioral patterns",
            nextSteps: ["Schedule follow-up campaign", "Update customer profile", "Generate personalized content"]
          }
        }));
        setDemoRunning(false);
      }, 4000);
      
    } catch (error) {
      console.error("Demo error:", error);
      setDemoRunning(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Premium Background */}
      <div className="absolute inset-0 gradient-mesh"></div>
      <MinimalParticles particleCount={40} className="opacity-70" />
      
      {/* Subtle Lighting Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl opacity-60"></div>
      </div>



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
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-20">
        <div className="text-center mb-8 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-4 md:mb-6"
          >
            <Badge className="gradient-secondary text-white border-0 mb-4 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-semibold glow-secondary">
              <Play className="w-3 md:w-4 h-3 md:h-4 mr-1 md:mr-2" />
              Live Demo Experience
            </Badge>
          </motion.div>

          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-4 md:mb-6 leading-tight px-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-gradient-primary text-glow">
              Watch AI Agents
            </span>
            <br />
            <span className="text-white">
              Work Autonomously
            </span>
          </motion.h1>

          <motion.p 
            className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-300 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Experience the power of our advanced agentic AI platform. Watch as intelligent agents
            make decisions, process data, and execute complex workflows autonomously.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mb-8 md:mb-12 px-4"
          >
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Button 
                size="lg"
                onClick={handleStartDemo}
                disabled={demoRunning}
                className="btn-premium text-base md:text-lg px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto"
              >
                <Play className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                {demoRunning ? "Running Demo..." : "Start Live Demo"}
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => setLocation("/features")}
                className="border-white/20 text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto"
              >
                View Features
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Live Demo Results Area - Only show when demo is running or has results */}
        {(demoRunning || demoResults) && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mb-8 md:mb-16"
          >
            <GlassEffect>
              <div className="glass-card border-white/20 rounded-xl md:rounded-2xl p-4 md:p-8">
                <div className="bg-black/60 rounded-lg md:rounded-xl p-4 md:p-8 mb-4 md:mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
                  <div className="relative z-10">
                    {demoResults ? (
                      <div className="space-y-4 md:space-y-6">
                        <div className="text-center">
                          <h3 className="text-lg md:text-2xl font-bold text-white mb-2">Demo Process: {demoResults.processId}</h3>
                          <p className="text-accent font-semibold text-sm md:text-base">{demoResults.message}</p>
                        </div>
                        
                        <div className="space-y-2 md:space-y-3">
                          {demoResults.steps.map((step: any, idx: number) => (
                            <div key={idx} className="flex items-start sm:items-center gap-2 md:gap-3 p-2 md:p-3 bg-black/40 rounded-lg">
                              <div className="flex-shrink-0 mt-0.5 sm:mt-0">
                                {step.status === "completed" ? (
                                  <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-green-400" />
                                ) : step.status === "running" ? (
                                  <Clock className="w-4 md:w-5 h-4 md:h-5 text-blue-400 animate-spin" />
                                ) : (
                                  <div className="w-4 md:w-5 h-4 md:h-5 rounded-full border-2 border-neutral-600"></div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                  <span className="text-white font-medium text-sm md:text-base">Step {step.step}:</span>
                                  <span className="text-neutral-300 text-sm md:text-base">{step.description}</span>
                                </div>
                                {step.timestamp && (
                                  <span className="text-xs text-neutral-500 sm:hidden">
                                    {new Date(step.timestamp).toLocaleTimeString()}
                                  </span>
                                )}
                              </div>
                              {step.timestamp && (
                                <span className="text-xs text-neutral-500 ml-auto hidden sm:block">
                                  {new Date(step.timestamp).toLocaleTimeString()}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        {demoResults.results && (
                          <div className="mt-4 md:mt-6 p-3 md:p-4 bg-green-900/20 border border-green-400/30 rounded-lg">
                            <h4 className="text-green-400 font-bold mb-2 text-sm md:text-base">Autonomous Decision Results:</h4>
                            <div className="space-y-2 text-xs md:text-sm">
                              <p><span className="text-white font-medium">Confidence:</span> <span className="text-green-400">{demoResults.results.confidence}%</span></p>
                              <p><span className="text-white font-medium">Decision:</span> <span className="text-neutral-300">{demoResults.results.decision}</span></p>
                              <p><span className="text-white font-medium">Reasoning:</span> <span className="text-neutral-300">{demoResults.results.reasoning}</span></p>
                              <div>
                                <span className="text-white font-medium">Next Steps:</span>
                                <ul className="list-disc list-inside text-neutral-300 ml-2 md:ml-4 mt-1">
                                  {demoResults.results.nextSteps.map((step: string, idx: number) => (
                                    <li key={idx} className="break-words">{step}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        <div className="text-center">
                          <Button 
                            onClick={() => setDemoResults(null)}
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                          >
                            Run Another Demo
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="w-12 md:w-16 h-12 md:h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <h3 className="text-lg md:text-2xl font-bold text-white mb-2">Running Live Demo</h3>
                        <p className="text-neutral-300 text-sm md:text-base">
                          AI agents are processing your request...
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-neutral-300 text-sm text-center">
                  This demonstrates real autonomous AI decision-making capabilities
                </p>
              </div>
            </GlassEffect>
          </motion.div>
        )}

        {/* Demo Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {demoFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 + index * 0.1 }}
            >
              <GlassEffect>
                <Card className="glass-card border-white/20 text-white h-full">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-black/40`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-white">{feature.title}</CardTitle>
                    <CardDescription className="text-neutral-300">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </GlassEffect>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center"
        >
          <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Build Your Own AI Workflows?
            </h2>
            <p className="text-base md:text-lg text-neutral-300 mb-8">
              Start creating autonomous AI agents that work 24/7 for your business.
            </p>
            <Button 
              size="lg" 
              onClick={() => window.location.href = "/api/login"}
              className="btn-premium text-base md:text-lg px-6 md:px-8 py-3"
            >
              <Zap className="w-5 h-5 mr-2" />
              Get Started Now
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}