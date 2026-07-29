import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import type { Workflow } from "@shared/schema";

export default function RecentWorkflows() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: workflows = [], isLoading } = useQuery({
    queryKey: ["/api/workflows"],
    enabled: isAuthenticated,
    retry: false,
  });

  const getWorkflowIcon = (nodes: any[]) => {
    if (!nodes || nodes.length === 0) return "📄";
    
    const hasAI = nodes.some((node: any) => 
      node.data?.nodeType?.includes("ai") || node.type?.includes("ai")
    );
    if (hasAI) return "🤖";
    
    const hasFilter = nodes.some((node: any) => 
      node.data?.nodeType?.includes("filter") || node.type?.includes("filter")
    );
    if (hasFilter) return "🔍";
    
    return "⚡";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-accent text-white";
      case "paused":
        return "bg-yellow-500 text-white";
      case "draft":
        return "bg-neutral-500 text-white";
      default:
        return "bg-neutral-200 text-neutral-700";
    }
  };

  const getNodeDescription = (nodes: any[]) => {
    if (!nodes || nodes.length === 0) return "Empty workflow";
    
    const nodeTypes = nodes.map((node: any) => {
      const type = node.data?.nodeType || node.type;
      if (type?.includes("ai")) return "AI";
      if (type?.includes("filter")) return "Filter";
      if (type?.includes("transform")) return "Transform";
      return "Process";
    });
    
    const uniqueTypes = [...new Set(nodeTypes)].slice(0, 3);
    return uniqueTypes.join(" → ");
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Workflows</CardTitle>
            <div className="h-6 w-16 bg-neutral-200 rounded animate-pulse"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-neutral-200 rounded-lg"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-neutral-200 rounded"></div>
                    <div className="h-3 w-48 bg-neutral-200 rounded"></div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-6 w-16 bg-neutral-200 rounded"></div>
                  <div className="h-4 w-4 bg-neutral-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const recentWorkflows = workflows.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Workflows</CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setLocation("/workflows")}
            className="text-primary hover:text-blue-800"
          >
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {recentWorkflows.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🤖</div>
            <p className="text-neutral-500 mb-4">No workflows yet</p>
            <Button 
              onClick={() => setLocation("/workflow-builder")}
              className="bg-primary hover:bg-blue-800"
            >
              Create Your First Workflow
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {recentWorkflows.map((workflow: Workflow) => (
              <div 
                key={workflow.id}
                className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
                onClick={() => setLocation(`/workflow-builder/${workflow.id}`)}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white text-lg">
                    {getWorkflowIcon(workflow.nodes as any[])}
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-800">{workflow.name}</h3>
                    <p className="text-sm text-neutral-500">
                      {getNodeDescription(workflow.nodes as any[])}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className={getStatusColor(workflow.status)}>
                    {workflow.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
