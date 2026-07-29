import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

import { Plus, Zap, TrendingUp, BarChart3, Users, Workflow, Bot, Sparkles, Menu, Brain, Play, Loader2, CheckCircle } from "lucide-react";

const scrollReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import GlassEffect from "@/components/effects/glass-effect";
import MinimalParticles from "@/components/effects/minimal-particles";
import Sidebar from "@/components/layout/sidebar";
import MobileSidebar from "@/components/layout/mobile-sidebar";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const queryClient = useQueryClient();

  // Sample data for charts
  const chartData = [
    { name: 'Jan', workflows: 4, executions: 24 },
    { name: 'Feb', workflows: 3, executions: 13 },
    { name: 'Mar', workflows: 2, executions: 98 },
    { name: 'Apr', workflows: 7, executions: 39 },
    { name: 'May', workflows: 5, executions: 48 },
    { name: 'Jun', workflows: 8, executions: 38 },
  ];

  const pieData = [
    { name: 'Completed', value: 65, color: '#3b82f6' },
    { name: 'Running', value: 25, color: '#06b6d4' },
    { name: 'Failed', value: 10, color: '#ef4444' },
  ];

  // Fetch dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/dashboard/stats'],
    enabled: isAuthenticated,
  });

  // Fetch AI agents
  const { data: aiAgents = [] } = useQuery({
    queryKey: ['/api/ai-agents'],
    enabled: isAuthenticated,
  });

  // AI agent execution mutation
  const executeAgentMutation = useMutation({
    mutationFn: async ({ agentId, input }: { agentId: string; input: any }) => {
      const response = await apiRequest('POST', `/api/ai-agents/${agentId}/execute`, input);
      return response.json();
    },
    onSuccess: (data) => {
      setExecutionResult(data);
      toast({
        title: "AI Agent Executed Successfully",
        description: `${data.agentId} completed the task`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
    },
    onError: (error) => {
      toast({
        title: "AI Execution Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Live workflow demo mutation
  const demoWorkflowMutation = useMutation({
    mutationFn: async (scenario: string) => {
      const response = await apiRequest('POST', '/api/demo/execute-workflow', { scenario });
      return response.json();
    },
    onSuccess: (data) => {
      setExecutionResult(data);
      toast({
        title: "Live Workflow Executed",
        description: "Real AI workflow completed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
    },
    onError: (error) => {
      toast({
        title: "Workflow Execution Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleExecuteAgent = async (agentId: string, sampleInput: any) => {
    executeAgentMutation.mutate({ agentId, input: sampleInput });
  };

  const handleExecuteDemo = async () => {
    demoWorkflowMutation.mutate("Analyze market trends for a new AI product launch and create a comprehensive marketing strategy");
  };

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-900 to-black"></div>
      <MinimalParticles />
      
      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64 relative z-10">
        {/* Mobile Header */}
        <div className="md:hidden bg-black/80 backdrop-blur-xl border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(true)}
                className="text-white hover:bg-white/10"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                <span className="font-bold text-white">FlowCraft AI</span>
              </div>
            </div>
            {user && (
              <div className="text-sm text-neutral-300">
                Welcome, {user.firstName || 'User'}
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4 md:p-6 space-y-6">
          {/* Header */}
          <motion.div 
            className="space-y-2"
            initial="hidden"
            animate="visible"
            variants={scrollReveal}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-neutral-400">Manage your AI workflows and automations</p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
          >
            {[
              { title: "Active Agents", value: stats?.activeAgents || 24, icon: Bot, color: "text-primary" },
              { title: "Workflows", value: stats?.totalWorkflows || 12, icon: Workflow, color: "text-cyan-400" },
              { title: "Executions", value: stats?.totalExecutions || 1240, icon: Zap, color: "text-green-400" },
              { title: "Success Rate", value: `${stats?.successRate || 94}%`, icon: TrendingUp, color: "text-blue-400" }
            ].map((stat, idx) => (
              <motion.div key={stat.title} variants={scrollReveal} transition={{ duration: 0.3 }}>
                <GlassEffect>
                  <Card className="glass-card border-white/20 text-white">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs md:text-sm text-neutral-400">{stat.title}</p>
                          <p className="text-xl md:text-2xl font-bold">{stat.value}</p>
                        </div>
                        <stat.icon className={`w-6 h-6 md:w-8 md:h-8 ${stat.color}`} />
                      </div>
                    </CardContent>
                  </Card>
                </GlassEffect>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts Grid */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
          >
            {/* Workflow Performance */}
            <motion.div variants={scrollReveal} transition={{ duration: 0.4 }}>
              <GlassEffect>
                <Card className="glass-card border-white/20 text-white">
                  <CardHeader>
                    <CardTitle className="text-white">Workflow Performance</CardTitle>
                    <CardDescription className="text-neutral-400">
                      Monthly workflow and execution trends
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis dataKey="name" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'rgba(0,0,0,0.8)', 
                              border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: '8px'
                            }} 
                          />
                          <Line type="monotone" dataKey="workflows" stroke="#3b82f6" strokeWidth={2} />
                          <Line type="monotone" dataKey="executions" stroke="#06b6d4" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </GlassEffect>
            </motion.div>

            {/* Execution Status */}
            <motion.div variants={scrollReveal} transition={{ duration: 0.4 }}>
              <GlassEffect>
                <Card className="glass-card border-white/20 text-white">
                  <CardHeader>
                    <CardTitle className="text-white">Execution Status</CardTitle>
                    <CardDescription className="text-neutral-400">
                      Distribution of workflow execution results
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'rgba(0,0,0,0.8)', 
                              border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: '8px'
                            }} 
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                      {pieData.map((entry) => (
                        <div key={entry.name} className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: entry.color }}
                          ></div>
                          <span className="text-sm text-neutral-400">{entry.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </GlassEffect>
            </motion.div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={scrollReveal}
            transition={{ duration: 0.4 }}
          >
            <GlassEffect>
              <Card className="glass-card border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                  <CardDescription className="text-neutral-400">
                    Get started with common workflow tasks
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button 
                      className="btn-premium h-auto p-4 flex-col gap-2"
                      onClick={() => setLocation('/workflows')}
                    >
                      <Plus className="w-5 h-5" />
                      <span>Create Workflow</span>
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                      onClick={() => setLocation('/templates')}
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Browse Templates</span>
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                      onClick={() => setLocation('/analytics')}
                    >
                      <BarChart3 className="w-5 h-5" />
                      <span>View Analytics</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </GlassEffect>
          </motion.div>

          {/* Real AI Execution Results */}
          {executionResult && (
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={scrollReveal}
              transition={{ duration: 0.4 }}
            >
              <GlassEffect>
                <Card className="glass-card border-white/20 text-white">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      Live AI Execution Result
                    </CardTitle>
                    <CardDescription className="text-neutral-400">
                      Real-time output from {executionResult.aiModelsUsed ? executionResult.aiModelsUsed.join(' & ') : 'AI models'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-neutral-400">Agent/Workflow:</span>
                          <p className="text-white font-medium">{executionResult.agentId || executionResult.demoType}</p>
                        </div>
                        <div>
                          <span className="text-neutral-400">Execution Time:</span>
                          <p className="text-white font-medium">{new Date(executionResult.timestamp).toLocaleTimeString()}</p>
                        </div>
                      </div>
                      
                      {executionResult.result && (
                        <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                          <h4 className="text-white font-medium mb-2">AI Output:</h4>
                          <pre className="text-neutral-300 text-xs overflow-x-auto whitespace-pre-wrap">
                            {JSON.stringify(executionResult.result, null, 2)}
                          </pre>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Badge className="bg-green-900/50 text-green-300 border-green-600">
                          Real AI Execution
                        </Badge>
                        <Badge className="bg-blue-900/50 text-blue-300 border-blue-600">
                          Status: {executionResult.status || 'Completed'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </GlassEffect>
            </motion.div>
          )}
          
          {/* Live AI Agent Actions */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={scrollReveal}
            transition={{ duration: 0.4 }}
          >
            <GlassEffect>
              <Card className="glass-card border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="h-5 w-5 text-cyan-400" />
                    Live AI Agents
                  </CardTitle>
                  <CardDescription className="text-neutral-400">
                    Execute real AI agents with OpenAI & Anthropic APIs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button 
                      onClick={handleExecuteDemo}
                      disabled={demoWorkflowMutation.isPending}
                      className="btn-premium h-auto p-4 flex-col gap-2"
                    >
                      {demoWorkflowMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                      <span>Execute Live Workflow</span>
                      <span className="text-xs opacity-75">Multi-Agent Pipeline</span>
                    </Button>
                    
                    <Button 
                      onClick={() => handleExecuteAgent('decision-agent', { 
                        scenario: 'Should we launch a new AI product in Q2 2025?',
                        factors: ['market conditions', 'competition', 'resources']
                      })}
                      disabled={executeAgentMutation.isPending}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                    >
                      {executeAgentMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Bot className="w-5 h-5" />
                      )}
                      <span>Decision Agent</span>
                      <span className="text-xs opacity-75">Claude 4.0 Sonnet</span>
                    </Button>
                    
                    <Button 
                      onClick={() => handleExecuteAgent('content-generator', { 
                        prompt: 'Create a marketing email for our new AI workflow platform',
                        contentType: 'email'
                      })}
                      disabled={executeAgentMutation.isPending}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                    >
                      {executeAgentMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Sparkles className="w-5 h-5" />
                      )}
                      <span>Content Generator</span>
                      <span className="text-xs opacity-75">Claude 4.0 Sonnet</span>
                    </Button>
                    
                    <Button 
                      onClick={() => handleExecuteAgent('data-processor', {
                        data: { users: 1250, revenue: 45000, growth: '23%' },
                        analysisType: 'business_metrics'
                      })}
                      disabled={executeAgentMutation.isPending}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                    >
                      {executeAgentMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <TrendingUp className="w-5 h-5" />
                      )}
                      <span>Data Processor</span>
                      <span className="text-xs opacity-75">GPT-4o</span>
                    </Button>
                    
                    <Button 
                      onClick={() => handleExecuteAgent('workflow-orchestrator', {
                        workflow: { name: 'Customer Onboarding', steps: ['send_welcome', 'setup_account', 'provide_tutorial'] },
                        priority: 'high'
                      })}
                      disabled={executeAgentMutation.isPending}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                    >
                      {executeAgentMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Workflow className="w-5 h-5" />
                      )}
                      <span>Workflow Orchestrator</span>
                      <span className="text-xs opacity-75">GPT-4o</span>
                    </Button>
                    
                    <Button 
                      onClick={() => handleExecuteAgent('api-caller', {
                        apiConfig: { endpoint: '/api/users', method: 'GET', retries: 3 },
                        errorHandling: true
                      })}
                      disabled={executeAgentMutation.isPending}
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 h-auto p-4 flex-col gap-2"
                    >
                      {executeAgentMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Zap className="w-5 h-5" />
                      )}
                      <span>Smart API Caller</span>
                      <span className="text-xs opacity-75">Claude 4.0 Sonnet</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </GlassEffect>
          </motion.div>
          
          {/* Workflow Builder Preview */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={scrollReveal}
            transition={{ duration: 0.4 }}
          >
            <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Workflow Builder</CardTitle>
                  <CardDescription>
                    Drag and drop to create powerful AI workflows
                  </CardDescription>
                </div>
                <Button 
                  onClick={() => setLocation("/workflow-builder")}
                  className="bg-secondary text-white hover:bg-purple-800"
                >
                  Open Builder
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-neutral-50 rounded-lg p-8 min-h-[400px] relative border-2 border-dashed border-neutral-200">
                {/* Sample Workflow Nodes */}
                <div className="absolute top-8 left-8">
                  <div className="bg-accent text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Start</span>
                  </div>
                </div>
                
                <div className="absolute top-8 left-48">
                  <div className="bg-white border-2 border-primary px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium">AI Process</span>
                  </div>
                </div>
                
                <div className="absolute top-8 left-96">
                  <div className="bg-white border-2 border-secondary px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2">
                    <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Filter</span>
                  </div>
                </div>
                
                <div className="absolute top-8 right-8">
                  <div className="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">End</span>
                  </div>
                </div>
                
                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="140" y1="32" x2="180" y2="32" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5,5" opacity="0.6"/>
                  <line x1="320" y1="32" x2="360" y2="32" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5,5" opacity="0.6"/>
                  <line x1="480" y1="32" x2="520" y2="32" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5,5" opacity="0.6"/>
                </svg>
                
                {/* Drag Zone Indicator */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-16 h-16 text-neutral-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    </svg>
                    <p className="text-neutral-400 font-medium">Drag components from the sidebar to build your workflow</p>
                    <p className="text-sm text-neutral-300 mt-2">Connect nodes to create powerful AI automations</p>
                  </div>
                </div>
              </div>
              
              {/* Component Palette */}
              <div className="mt-6 flex items-center space-x-4 overflow-x-auto pb-4">
                <div className="flex-shrink-0 bg-primary text-white px-3 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-blue-800 transition-colors">
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  AI Model
                </div>
                <div className="flex-shrink-0 bg-secondary text-white px-3 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-purple-800 transition-colors">
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                  Filter
                </div>
                <div className="flex-shrink-0 bg-accent text-white px-3 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-green-800 transition-colors">
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  Transform
                </div>
                <div className="flex-shrink-0 bg-neutral-600 text-white px-3 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-neutral-700 transition-colors">
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  Storage
                </div>
                <div className="flex-shrink-0 bg-orange-500 text-white px-3 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-orange-600 transition-colors">
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 17a2 2 0 002-2V9a2 2 0 00-2-2H9.5l-1-2H5a2 2 0 00-2 2v8a2 2 0 002 2h10z" />
                  </svg>
                  Trigger
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
