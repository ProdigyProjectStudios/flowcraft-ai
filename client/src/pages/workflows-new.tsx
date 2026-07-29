import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import { 
  Play, 
  Plus, 
  Edit3, 
  Trash2, 
  Clock, 
  CheckCircle, 
  XCircle,
  Workflow,
  Brain,
  Zap
} from "lucide-react";

export default function Workflows() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch workflows
  const { data: workflows, isLoading } = useQuery({
    queryKey: ['/api/workflows'],
    enabled: isAuthenticated,
  });

  // Delete workflow mutation
  const deleteWorkflowMutation = useMutation({
    mutationFn: async (workflowId: string) => {
      await apiRequest('DELETE', `/api/workflows/${workflowId}`);
    },
    onSuccess: () => {
      toast({
        title: "Workflow Deleted",
        description: "Workflow has been successfully deleted",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/workflows'] });
    },
  });

  // Execute workflow mutation
  const executeWorkflowMutation = useMutation({
    mutationFn: async (workflowId: string) => {
      const response = await apiRequest('POST', `/api/workflows/${workflowId}/execute`, {});
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Workflow Executed",
        description: `Workflow completed in ${data.executionTime || '4s'}`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/workflows'] });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'draft': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'paused': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'draft': return Clock;
      case 'paused': return XCircle;
      default: return Clock;
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Workflows" />
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-white">AI Workflows</h1>
            <p className="text-gray-400 text-sm mt-1">Build and manage intelligent automation</p>
          </div>
          <Link href="/workflow-builder">
            <Button className="h-9 text-sm bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
              <Plus className="w-4 h-4 mr-2" />
              New Workflow
            </Button>
          </Link>
        </div>

      {/* Quick Demo Section */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-medium text-white">1. Design</h3>
          </div>
          <p className="text-xs text-gray-500">Drag AI agents into a visual canvas</p>
        </div>
        <div className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <Workflow className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-medium text-white">2. Connect</h3>
          </div>
          <p className="text-xs text-gray-500">Link agents into intelligent pipelines</p>
        </div>
        <div className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-medium text-white">3. Execute</h3>
          </div>
          <p className="text-xs text-gray-500">Run with real AI from OpenAI & Anthropic</p>
        </div>
      </div>

      {/* Workflows Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06] animate-pulse">
              <div className="h-3 bg-white/[0.06] rounded mb-3 w-2/3"></div>
              <div className="h-2.5 bg-white/[0.04] rounded mb-2"></div>
              <div className="h-2.5 bg-white/[0.04] rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : workflows && Array.isArray(workflows) && workflows.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflows.map((workflow: any) => {
            const StatusIcon = getStatusIcon(workflow.status);
            return (
              <div key={workflow.id} className="group p-5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-base font-medium text-white truncate flex-1">{workflow.name}</h3>
                  <Badge className={`ml-2 text-xs px-2 py-0.5 ${getStatusColor(workflow.status)}`}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {workflow.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {workflow.description || "No description"}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>{workflow.nodes?.length || 0} nodes</span>
                  <span>{workflow.edges?.length || 0} connections</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => executeWorkflowMutation.mutate(workflow.id)}
                    disabled={executeWorkflowMutation.isPending}
                    className="flex-1 h-8 text-xs border-green-500/20 text-green-400 hover:bg-green-500/10"
                  >
                    <Play className="w-3.5 h-3.5 mr-1" />
                    Run
                  </Button>
                  <Link href={`/workflow-builder/${workflow.id}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0 border-white/[0.08] text-gray-400 hover:text-blue-400 hover:border-blue-500/20"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteWorkflowMutation.mutate(workflow.id)}
                    disabled={deleteWorkflowMutation.isPending}
                    className="h-8 w-8 p-0 border-white/[0.08] text-gray-400 hover:text-red-400 hover:border-red-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <Workflow className="w-10 h-10 text-gray-600 mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No workflows yet</h3>
          <p className="text-sm text-gray-500 mb-5 max-w-sm text-center">
            Create your first workflow to automate tasks with AI agents
          </p>
          <Link href="/workflow-builder">
            <Button className="h-9 text-sm bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
              <Plus className="w-4 h-4 mr-2" />
              Create Workflow
            </Button>
          </Link>
        </div>
      )}
      </div>
    </div>
  );
}