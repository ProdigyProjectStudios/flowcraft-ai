import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Bot, 
  Zap, 
  Brain, 
  Clock, 
  DollarSign, 
  Users,
  Activity,
  Target,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
  trend?: 'up' | 'down' | 'stable';
}

function PremiumStatCard({ title, value, change, icon: Icon, color, gradient, trend = 'stable' }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5`}></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
          <div className={`p-2 rounded-lg bg-gradient-to-br ${gradient}`}>
            <Icon className="h-4 w-4 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            {change !== undefined && (
              <div className={`flex items-center text-sm ${
                trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {trend === 'up' && <TrendingUp className="h-3 w-3 mr-1" />}
                {trend === 'down' && <TrendingDown className="h-3 w-3 mr-1" />}
                <span>{Math.abs(change)}%</span>
              </div>
            )}
          </div>
          <Progress 
            value={typeof value === 'number' ? Math.min(value, 100) : 65} 
            className={`mt-2 h-1`} 
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Mock data for charts
const executionData = [
  { name: 'Mon', executions: 45, success: 42, failed: 3 },
  { name: 'Tue', executions: 52, success: 48, failed: 4 },
  { name: 'Wed', executions: 38, success: 36, failed: 2 },
  { name: 'Thu', executions: 61, success: 57, failed: 4 },
  { name: 'Fri', executions: 73, success: 69, failed: 4 },
  { name: 'Sat', executions: 29, success: 28, failed: 1 },
  { name: 'Sun', executions: 41, success: 39, failed: 2 },
];

const performanceData = [
  { hour: '00:00', responseTime: 150, throughput: 85 },
  { hour: '04:00', responseTime: 120, throughput: 90 },
  { hour: '08:00', responseTime: 200, throughput: 75 },
  { hour: '12:00', responseTime: 180, throughput: 80 },
  { hour: '16:00', responseTime: 240, throughput: 70 },
  { hour: '20:00', responseTime: 160, throughput: 85 },
];

const agentTypeData = [
  { type: 'Decision', count: 15, color: '#3B82F6' },
  { type: 'Content', count: 8, color: '#8B5CF6' },
  { type: 'Data', count: 12, color: '#10B981' },
  { type: 'API', count: 6, color: '#F59E0B' },
  { type: 'Orchestrator', count: 4, color: '#EF4444' },
];

export default function PremiumStatsDashboard() {
  const stats = [
    {
      title: "Active AI Agents",
      value: 24,
      change: 12,
      trend: 'up' as const,
      icon: Bot,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "Workflow Executions",
      value: "1,247",
      change: 8,
      trend: 'up' as const,
      icon: Zap,
      color: "green",
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "AI Decisions Made",
      value: "3,892",
      change: 15,
      trend: 'up' as const,
      icon: Brain,
      color: "purple",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Avg Response Time",
      value: "1.2s",
      change: -5,
      trend: 'down' as const,
      icon: Clock,
      color: "orange",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "Credits Used",
      value: "847",
      change: 3,
      trend: 'up' as const,
      icon: DollarSign,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600"
    },
    {
      title: "Success Rate",
      value: "98.4%",
      change: 2,
      trend: 'up' as const,
      icon: Target,
      color: "emerald",
      gradient: "from-emerald-500 to-green-600"
    },
  ];

  return (
    <div className="space-y-6">
      {/* Premium Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <PremiumStatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Advanced Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Execution Trends */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  Execution Analytics
                </CardTitle>
                <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                  Real-time
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={executionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }} 
                  />
                  <Area
                    type="monotone"
                    dataKey="success"
                    stackId="1"
                    stroke="#10B981"
                    fill="url(#successGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="failed"
                    stackId="1"
                    stroke="#EF4444"
                    fill="url(#failedGradient)"
                  />
                  <defs>
                    <linearGradient id="successGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="failedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  Performance Insights
                </CardTitle>
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                  AI-Powered
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }} 
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="responseTime"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="throughput"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Agent Types Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 border-b">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" />
              AI Agent Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={agentTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }} 
                  />
                  <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              
              <div className="space-y-4">
                {agentTypeData.map((agent, index) => (
                  <div key={agent.type} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: agent.color }}
                      ></div>
                      <span className="font-medium">{agent.type} Agents</span>
                    </div>
                    <Badge variant="secondary">{agent.count}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}