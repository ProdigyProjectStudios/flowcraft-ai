import { useLocation } from 'wouter';
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import { useAuth } from "@/hooks/useAuth";
import { KarmaWidgetCompact } from "@/components/karma-widget";
import { 
  TrendingUp, 
  Play, 
  Plus,
  BarChart3,
  Brain,
  Zap
} from "lucide-react";

export default function SimpleDashboard() {
  const [, setLocation] = useLocation();
  const { user: authUser, isLoading } = useAuth();
  
  // Use authenticated user or demo user as fallback with guaranteed email
  const user = authUser || {
    id: 'demo-user-123',
    firstName: 'Demo',
    lastName: 'User', 
    email: 'demo@flowcraft.ai',
    planTier: 'Professional',
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <DashboardNavigation currentPage="Dashboard" />


      <div className="relative z-10 max-w-6xl mx-auto px-6 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <h1 className="text-2xl font-semibold text-white">
              Welcome back
            </h1>
            <p className="text-gray-400 text-sm mt-1">{user.email}</p>
          </div>
          <KarmaWidgetCompact />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          <Card className="bg-white/[0.03] border-white/[0.06]">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agents</span>
                <Brain className="h-4 w-4 text-blue-400/70" />
              </div>
              <div className="text-2xl font-bold text-white">12 / 25</div>
              <p className="text-xs text-gray-500 mt-1">48% used</p>
            </CardContent>
          </Card>

          <Card className="bg-white/[0.03] border-white/[0.06]">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Credits</span>
                <Zap className="h-4 w-4 text-purple-400/70" />
              </div>
              <div className="text-2xl font-bold text-white">847</div>
              <p className="text-xs text-gray-500 mt-1">Available this month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/[0.03] border-white/[0.06]">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Workflows</span>
                <TrendingUp className="h-4 w-4 text-green-400/70" />
              </div>
              <div className="text-2xl font-bold text-white">8</div>
              <p className="text-xs text-gray-500 mt-1">+2 this week</p>
            </CardContent>
          </Card>

          <Card className="bg-white/[0.03] border-white/[0.06]">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Executions</span>
                <Play className="h-4 w-4 text-orange-400/70" />
              </div>
              <div className="text-2xl font-bold text-white">156</div>
              <p className="text-xs text-gray-500 mt-1">+18% from last month</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setLocation('/workflow-builder')}
              className="group p-5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/30 hover:bg-blue-500/[0.05] transition-all duration-200 text-left"
            >
              <Plus className="w-5 h-5 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-white">Create Workflow</p>
              <p className="text-xs text-gray-500 mt-1">Start from scratch</p>
            </button>
            
            <button
              onClick={() => setLocation('/templates')}
              className="group p-5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-purple-500/30 hover:bg-purple-500/[0.05] transition-all duration-200 text-left"
            >
              <Brain className="w-5 h-5 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-white">Templates</p>
              <p className="text-xs text-gray-500 mt-1">Pre-built workflows</p>
            </button>
            
            <button
              onClick={() => setLocation('/analytics')}
              className="group p-5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-green-500/30 hover:bg-green-500/[0.05] transition-all duration-200 text-left"
            >
              <BarChart3 className="w-5 h-5 text-green-400 mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-white">Analytics</p>
              <p className="text-xs text-gray-500 mt-1">View insights</p>
            </button>
          </div>
        </motion.div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-green-500/[0.06] border border-green-500/[0.1]">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs text-green-400/80">All systems operational</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}