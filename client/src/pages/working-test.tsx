import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  Users, 
  Settings, 
  Play, 
  Plus,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";

interface DemoUser {
  id: string;
  name: string;
  email: string;
  tier: string;
  credits: number;
  agentsUsed: number;
  maxAgents: number;
}

function WorkingTest() {
  const [, setLocation] = useLocation();
  const [demoUser, setDemoUser] = useState<DemoUser | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('demoUser');
    if (stored) {
      setDemoUser(JSON.parse(stored));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('demoUser');
    setLocation('/demo-accounts');
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Starter': return '#3b82f6';
      case 'Professional': return '#8b5cf6';
      case 'Enterprise': return '#f97316';
      default: return '#6b7280';
    }
  };

  const getTierDescription = (tier: string) => {
    switch (tier) {
      case 'Starter': return 'Perfect for individual creators and freelancers';
      case 'Professional': return 'Ideal for growing teams and businesses';
      case 'Enterprise': return 'Full-scale solution for large organizations';
      default: return 'Your AI workflow platform';
    }
  };

  const recentActivity = [
    { action: "Created workflow", name: "Customer Support Bot", time: "2 hours ago", type: "success" },
    { action: "Executed workflow", name: "Data Analysis Pipeline", time: "5 hours ago", type: "info" },
    { action: "Updated template", name: "Marketing Campaign", time: "1 day ago", type: "warning" },
  ];

  const quickActions = [
    { title: "Create Workflow", icon: Plus, action: () => setLocation('/workflow-builder'), color: "bg-blue-600" },
    { title: "Browse Templates", icon: Brain, action: () => setLocation('/templates'), color: "bg-purple-600" },
    { title: "View Analytics", icon: BarChart3, action: () => setLocation('/analytics'), color: "bg-green-600" },
  ];

  if (!demoUser) {
    // Show demo selection prompt
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/20 rounded-full blur-lg"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center max-w-md"
        >
          <Card className="bg-black/60 backdrop-blur-xl border-white/20">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
              </div>
              <CardTitle className="text-white text-xl">Welcome to FlowCraft AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300 text-sm">
                To see your personalized dashboard, please select a demo account to experience different user tiers.
              </p>
              <div className="space-y-2">
                <Button 
                  onClick={() => setLocation('/demo-accounts')}
                  className="w-full btn-premium"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Choose Demo Account
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = '/api/login'}
                  className="w-full border-white/20 text-white hover:bg-white/10"
                >
                  Use Real Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/20 rounded-full blur-lg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: getTierColor(demoUser.tier) }}
              >
                {demoUser.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Welcome back, {demoUser.name.split(' ')[0]}
                </h1>
                <div className="flex items-center space-x-3">
                  <Badge 
                    className="text-white border-0 text-xs"
                    style={{ backgroundColor: getTierColor(demoUser.tier) }}
                  >
                    {demoUser.tier} Plan
                  </Badge>
                  <p className="text-gray-400 text-sm">{getTierDescription(demoUser.tier)}</p>
                </div>
              </div>
            </div>
            <Button 
              onClick={handleLogout}
              variant="outline"
              className="border-white/20 text-gray-300 hover:bg-white/10"
            >
              Switch Account
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="bg-black/40 backdrop-blur-lg border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">AI Agents</CardTitle>
              <Brain className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {demoUser.agentsUsed}/{demoUser.maxAgents === -1 ? '∞' : demoUser.maxAgents}
              </div>
              <p className="text-xs text-gray-400">
                {demoUser.maxAgents === -1 ? 'Unlimited' : `${Math.round((demoUser.agentsUsed / demoUser.maxAgents) * 100)}% used`}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-lg border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Credits</CardTitle>
              <Zap className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {demoUser.credits === 999999 ? '∞' : demoUser.credits.toLocaleString()}
              </div>
              <p className="text-xs text-gray-400">
                {demoUser.credits === 999999 ? 'Unlimited' : 'Available this month'}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-lg border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Workflows</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">24</div>
              <p className="text-xs text-gray-400">+3 this week</p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-lg border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Executions</CardTitle>
              <Play className="h-4 w-4 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1,247</div>
              <p className="text-xs text-gray-400">+12% from last month</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-black/40 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-blue-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => {
                  const IconComponent = action.icon;
                  return (
                    <Button
                      key={index}
                      onClick={action.action}
                      variant="ghost"
                      className="w-full justify-start p-4 h-auto hover:bg-white/10 border border-white/10"
                    >
                      <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center mr-3`}>
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-white font-medium">{action.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                    </Button>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-black/40 backdrop-blur-lg border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-purple-400" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'success' ? 'bg-green-400' :
                      activity.type === 'info' ? 'bg-blue-400' : 'bg-yellow-400'
                    }`} />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{activity.action}</p>
                      <p className="text-gray-400 text-xs">{activity.name}</p>
                    </div>
                    <p className="text-gray-500 text-xs">{activity.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-green-900/20 backdrop-blur-lg border-green-500/20">
            <CardContent className="flex items-center justify-center p-6">
              <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
              <div className="text-center">
                <p className="text-white font-medium">Platform Status: Online and Functional</p>
                <p className="text-green-300 text-sm">All systems operational</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default WorkingTest;