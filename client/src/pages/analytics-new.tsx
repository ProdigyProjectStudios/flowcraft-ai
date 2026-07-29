import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Zap,
  Brain,
  Activity,
  DollarSign,
  Users
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

export default function Analytics() {
  const { isAuthenticated } = useAuth();

  // Sample analytics data
  const executionData = [
    { name: "Jan", executions: 45, success: 43, failed: 2 },
    { name: "Feb", executions: 78, success: 75, failed: 3 },
    { name: "Mar", executions: 125, success: 120, failed: 5 },
    { name: "Apr", executions: 156, success: 149, failed: 7 },
    { name: "May", executions: 203, success: 195, failed: 8 },
    { name: "Jun", executions: 289, success: 278, failed: 11 },
  ];

  const agentUsageData = [
    { name: "Decision Agent", value: 35, color: "#3b82f6" },
    { name: "Content Generator", value: 28, color: "#8b5cf6" },
    { name: "Data Processor", value: 20, color: "#10b981" },
    { name: "API Caller", value: 12, color: "#f59e0b" },
    { name: "Orchestrator", value: 5, color: "#ef4444" },
  ];

  const costData = [
    { name: "Week 1", openai: 12.50, anthropic: 8.30 },
    { name: "Week 2", openai: 18.75, anthropic: 14.20 },
    { name: "Week 3", openai: 25.40, anthropic: 16.80 },
    { name: "Week 4", openai: 31.20, anthropic: 22.10 },
  ];

  // Fetch real analytics data
  const { data: stats } = useQuery({
    queryKey: ['/api/dashboard/stats'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Analytics" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Analytics Dashboard</h1>
        <p className="text-gray-400 mt-2">Monitor AI workflow performance and usage metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Executions</p>
                <p className="text-2xl font-bold text-white">{stats?.totalExecutions || 0}</p>
                <Badge variant="secondary" className="mt-2 bg-green-500/10 text-green-400 border-green-500/20">
                  +23% this month
                </Badge>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/10">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Success Rate</p>
                <p className="text-2xl font-bold text-white">{stats?.successRate || 96}%</p>
                <Badge variant="secondary" className="mt-2 bg-green-500/10 text-green-400 border-green-500/20">
                  +2% improvement
                </Badge>
              </div>
              <div className="p-3 rounded-lg bg-green-500/10">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Avg Runtime</p>
                <p className="text-2xl font-bold text-white">4.2s</p>
                <Badge variant="secondary" className="mt-2 bg-blue-500/10 text-blue-400 border-blue-500/20">
                  -0.8s faster
                </Badge>
              </div>
              <div className="p-3 rounded-lg bg-purple-500/10">
                <Clock className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">API Costs</p>
                <p className="text-2xl font-bold text-white">$89.50</p>
                <Badge variant="secondary" className="mt-2 bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                  This month
                </Badge>
              </div>
              <div className="p-3 rounded-lg bg-yellow-500/10">
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Execution Trends */}
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Execution Trends
            </CardTitle>
            <CardDescription className="text-gray-400">
              Monthly workflow execution statistics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={executionData}>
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
                  <Line type="monotone" dataKey="executions" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="success" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Agent Usage */}
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              AI Agent Usage
            </CardTitle>
            <CardDescription className="text-gray-400">
              Distribution of agent types in workflows
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={agentUsageData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {agentUsageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Analysis */}
      <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-yellow-400" />
            API Cost Analysis
          </CardTitle>
          <CardDescription className="text-gray-400">
            Weekly breakdown of OpenAI and Anthropic API costs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData}>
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
                <Bar dataKey="openai" fill="#10b981" name="OpenAI" />
                <Bar dataKey="anthropic" fill="#8b5cf6" name="Anthropic" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="mt-8">
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Performance Insights</CardTitle>
            <CardDescription className="text-gray-400">
              AI-generated insights about your workflow performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="font-semibold text-green-400">High Performance</span>
                </div>
                <p className="text-sm text-gray-300">
                  Your Decision Agent workflows show 96% success rate, exceeding industry average by 12%.
                </p>
              </div>
              
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  <span className="font-semibold text-blue-400">Optimization Opportunity</span>
                </div>
                <p className="text-sm text-gray-300">
                  Consider using more Content Generator agents - they show 23% faster execution times.
                </p>
              </div>
              
              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  <span className="font-semibold text-purple-400">Cost Efficiency</span>
                </div>
                <p className="text-sm text-gray-300">
                  Your current mix of OpenAI and Anthropic agents is cost-optimal for your workflow patterns.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
}