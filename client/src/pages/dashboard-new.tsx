import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Bot, Workflow, Zap, TrendingUp, Plus, Play, BarChart3 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLocation } from "wouter";
import BottomNavigation from "@/components/layout/bottom-navigation";

// Desktop-first dashboard layout
export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const [executionResult, setExecutionResult] = useState<any>(null);

  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  // Sample performance data
  const chartData = [
    { name: "Jan", workflows: 4, executions: 240 },
    { name: "Feb", workflows: 6, executions: 398 },
    { name: "Mar", workflows: 8, executions: 520 },
    { name: "Apr", workflows: 12, executions: 850 },
    { name: "May", workflows: 16, executions: 1240 },
    { name: "Jun", workflows: 18, executions: 1460 },
  ];

  // Fetch dashboard stats
  const { data: stats } = useQuery({
    queryKey: ['/api/dashboard/stats'],
    enabled: isAuthenticated,
  });

  // Fetch AI agents
  const { data: agents } = useQuery({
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
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      toast({
        title: "AI Agent Executed",
        description: "Agent completed successfully with real AI processing",
      });
    },
    onError: (error) => {
      toast({
        title: "Execution Failed",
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
        title: "Live Demo Completed",
        description: `Multi-agent workflow executed in ${data.result?.executionTime || '4s'}`,
      });
    },
  });

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "demo":
        demoWorkflowMutation.mutate("Customer onboarding automation workflow");
        break;
      case "decision":
        executeAgentMutation.mutate({
          agentId: "decision-agent",
          input: { scenario: "Should we expand to new markets?", factors: ["budget", "competition", "demand"] }
        });
        break;
      case "content":
        executeAgentMutation.mutate({
          agentId: "content-generator", 
          input: { prompt: "AI workflow automation platform", contentType: "social media" }
        });
        break;
    }
  };



  const menuItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: Workflow, label: "Workflows", path: "/workflows" },
    { icon: LayoutTemplate, label: "Templates", path: "/templates" },
    { icon: PieChart, label: "Analytics", path: "/analytics" },
    { icon: Play, label: "Test AI", path: "/test" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 pb-20">
      {/* Clean Header */}
      <div className="sticky top-0 z-40 bg-black/90 backdrop-blur-lg border-b border-white/10">
        <div className="px-4 py-3 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <Brain className="w-6 h-6 text-blue-400" />
            <span className="text-lg font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              FlowCraft AI
            </span>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/20 rounded-full blur-lg"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-4 lg:p-8">
        <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Welcome back, {(user as any)?.firstName || user?.email?.split('@')[0] || 'User'}!
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Your AI automation platform is ready
          </p>
        </div>
        
        <div className="flex justify-center">
          <Button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/25"
            onClick={() => setLocation('/workflow-builder')}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Active Agents", value: (agents as any)?.length || 5, icon: Bot, color: "text-blue-400", change: "+12%" },
          { title: "Total Workflows", value: (stats as any)?.totalWorkflows || 1, icon: Workflow, color: "text-purple-400", change: "+8%" },
          { title: "Executions Today", value: (stats as any)?.totalExecutions || 0, icon: Zap, color: "text-green-400", change: "+23%" },
          { title: "Success Rate", value: `${(stats as any)?.successRate || 98}%`, icon: TrendingUp, color: "text-cyan-400", change: "+2%" }
        ].map((stat) => (
          <Card key={stat.title} className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <Badge variant="secondary" className="mt-2 bg-green-500/10 text-green-400 border-green-500/20">
                    {stat.change}
                  </Badge>
                </div>
                <div className={`p-3 rounded-lg bg-gray-800/50`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Workflow Performance
            </CardTitle>
            <CardDescription className="text-gray-400">
              Monthly trends and execution metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Line type="monotone" dataKey="workflows" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="executions" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Quick Actions
            </CardTitle>
            <CardDescription className="text-gray-400">
              Test AI agents with real execution
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={() => handleQuickAction("demo")}
              disabled={demoWorkflowMutation.isPending}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Play className="w-4 h-4 mr-2" />
              {demoWorkflowMutation.isPending ? "Running..." : "Live Demo Workflow"}
            </Button>
            
            <Button 
              onClick={() => handleQuickAction("decision")}
              disabled={executeAgentMutation.isPending}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/5"
            >
              <Bot className="w-4 h-4 mr-2" />
              Decision Agent
            </Button>
            
            <Button 
              onClick={() => handleQuickAction("content")}
              disabled={executeAgentMutation.isPending}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/5"
            >
              <Zap className="w-4 h-4 mr-2" />
              Content Generator
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Execution Results */}
      {executionResult && (
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Latest AI Execution Result</CardTitle>
            <CardDescription className="text-gray-400">
              Real-time autonomous AI processing with {executionResult.aiModelsUsed?.join(", ") || "AI models"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-800/50 rounded-lg p-4 font-mono text-sm text-gray-300 max-h-96 overflow-y-auto">
              <pre>{JSON.stringify(executionResult, null, 2)}</pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Available AI Agents */}
      {agents && (
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Available AI Agents</CardTitle>
            <CardDescription className="text-gray-400">
              {(agents as any)?.length || 0} autonomous agents ready for execution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(agents as any)?.map((agent: any) => (
                <div key={agent.id} className="p-4 rounded-lg bg-gray-800/50 border border-white/10">
                  <h3 className="font-semibold text-white">{agent.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{agent.description}</p>
                  <Badge variant="secondary" className="mt-2 bg-blue-500/10 text-blue-400 border-blue-500/20">
                    {agent.model === 'openai' ? 'GPT-4o' : 'Claude 4.0'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}