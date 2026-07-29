import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, Bot, Settings, BarChart3 } from "lucide-react";

export default function InstantDashboard() {
  const quickActions = [
    {
      title: "AI Workflow Builder",
      description: "Create autonomous AI agents",
      icon: Bot,
      action: () => window.location.href = "/workflows"
    },
    {
      title: "Test AI Agents",
      description: "Try our 7 AI agent types",
      icon: Zap,
      action: () => window.location.href = "/test"
    },
    {
      title: "View Analytics", 
      description: "Monitor workflow performance",
      icon: BarChart3,
      action: () => window.location.href = "/analytics"
    },
    {
      title: "Workflow Templates",
      description: "Pre-built automation templates",
      icon: Settings,
      action: () => window.location.href = "/templates"
    }
  ];

  const stats = [
    { label: "Active Agents", value: "7", change: "+2 today" },
    { label: "Workflows", value: "15", change: "+5 this week" },
    { label: "Success Rate", value: "94%", change: "+3% improvement" },
    { label: "AI Credits", value: "2,450", change: "850 remaining" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            FlowCraft AI Dashboard
          </h1>
          <p className="text-muted-foreground">
            Autonomous AI workflow automation platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-green-600">
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer" onClick={action.action}>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <action.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent AI Activity</CardTitle>
            <CardDescription>Latest autonomous agent executions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { time: "2 min ago", action: "Content Generator created marketing copy", status: "success" },
                { time: "5 min ago", action: "Decision Agent analyzed customer data", status: "success" },
                { time: "8 min ago", action: "Workflow Orchestrator completed automation", status: "success" },
                { time: "12 min ago", action: "Data Processor generated insights report", status: "success" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <div className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    {activity.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}