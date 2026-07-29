import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CleanHeader from "@/components/layout/clean-header";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";
import { BarChart3, TrendingUp, Clock, Target } from "lucide-react";

export default function Analytics() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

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

  // Fetch dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Fetch workflows for analytics
  const { data: workflows = [], isLoading: workflowsLoading } = useQuery({
    queryKey: ["/api/workflows"],
    enabled: isAuthenticated,
    retry: false,
  });

  if (isLoading || statsLoading || workflowsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800">
      <CleanHeader />

      <div className="p-6 pt-20">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-3">
            <BarChart3 className="w-10 h-10 text-blue-400" />
            Analytics Dashboard
          </h1>
          <p className="text-gray-300 text-lg mt-2">Monitor AI workflow performance and usage metrics</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Executions</p>
                  <h3 className="text-2xl font-bold text-white">{stats?.totalExecutions || 3}</h3>
                  <p className="text-xs text-green-400">+23% this month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Success Rate</p>
                  <h3 className="text-2xl font-bold text-white">94%</h3>
                  <p className="text-xs text-blue-400">+2% improvement</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Avg Runtime</p>
                  <h3 className="text-2xl font-bold text-white">4.2s</h3>
                  <p className="text-xs text-purple-400">-0.8s faster</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Workflow Performance Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Execution Trends</CardTitle>
              <CardDescription className="text-gray-400">
                AI workflow execution performance over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Chart visualization coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Top Performing Workflows</CardTitle>
              <CardDescription className="text-gray-400">
                Most successful AI automation workflows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(workflows as any[]).slice(0, 5).map((workflow: any, index: number) => (
                  <div key={workflow.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-400">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-white">{workflow.name || "Unnamed Workflow"}</p>
                        <p className="text-xs text-gray-400">
                          Last run: {new Date(workflow.updatedAt || Date.now()).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant={workflow.status === "active" ? "default" : "secondary"}
                      className={workflow.status === "active" ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-400"}
                    >
                      {workflow.status || "draft"}
                    </Badge>
                  </div>
                ))}
                
                {workflows.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    No workflows yet. Create your first AI automation!
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Recent Activity</CardTitle>
            <CardDescription className="text-gray-400">
              Latest workflow executions and performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="font-medium text-white">Decision Agent completed successfully</p>
                    <p className="text-sm text-gray-400">AI product launch decision - 85% confidence</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">2 hours ago</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <div>
                    <p className="font-medium text-white">Content Generator workflow executed</p>
                    <p className="text-sm text-gray-400">Marketing content creation completed</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">4 hours ago</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <div>
                    <p className="font-medium text-white">Data Processor analyzed customer data</p>
                    <p className="text-sm text-gray-400">Customer insights report generated</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">1 day ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <MobileHamburgerMenu />
    </div>
  );
}