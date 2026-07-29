import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useLocation } from "wouter";
import type { Workflow } from "@shared/schema";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "@/components/effects/scroll-reveal";

export default function Workflows() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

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

  // Fetch workflows
  const { data: workflows = [], isLoading: workflowsLoading } = useQuery({
    queryKey: ["/api/workflows"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Delete workflow mutation
  const deleteWorkflowMutation = useMutation({
    mutationFn: async (workflowId: string) => {
      await apiRequest("DELETE", `/api/workflows/${workflowId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
      toast({
        title: "Workflow Deleted",
        description: "The workflow has been deleted successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Delete Failed",
        description: "Failed to delete workflow. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Execute workflow mutation
  const executeWorkflowMutation = useMutation({
    mutationFn: async (workflowId: string) => {
      return await apiRequest("POST", `/api/workflows/${workflowId}/execute`, { input: {} });
    },
    onSuccess: () => {
      toast({
        title: "Workflow Executed",
        description: "Your workflow has been executed successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Execution Failed",
        description: error.message || "Failed to execute workflow.",
        variant: "destructive",
      });
    },
  });

  // Filter workflows based on search term
  const filteredWorkflows = workflows.filter((workflow: Workflow) =>
    workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    workflow.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const getWorkflowIcon = (nodes: any[]) => {
    if (!nodes || nodes.length === 0) return "📄";
    
    const hasAI = nodes.some((node: any) => 
      node.type?.includes("ai") || node.type?.includes("gpt")
    );
    if (hasAI) return "🤖";
    
    const hasFilter = nodes.some((node: any) => 
      node.type?.includes("filter")
    );
    if (hasFilter) return "🔍";
    
    return "⚡";
  };

  if (isLoading || workflowsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading workflows...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar 
          title="Workflows" 
          subtitle="Manage and monitor your AI workflows"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Input
                placeholder="Search workflows..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-80"
              />
            </div>
            <Button 
              onClick={() => setLocation("/workflow-builder")}
              className="bg-primary hover:bg-blue-800"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              New Workflow
            </Button>
          </div>

          {/* Workflows Grid */}
          {filteredWorkflows.length === 0 ? (
            <ScrollReveal>
              <Card className="text-center py-12">
                <CardContent>
                  <div className="text-6xl mb-4">🤖</div>
                  <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                    {searchTerm ? "No workflows found" : "No workflows yet"}
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    {searchTerm 
                      ? "Try adjusting your search terms or create a new workflow."
                      : "Create your first AI workflow to get started with automation."
                    }
                  </p>
                  <Button 
                    onClick={() => setLocation("/workflow-builder")}
                    className="bg-primary hover:bg-blue-800"
                  >
                    Create Workflow
                  </Button>
                </CardContent>
              </Card>
            </ScrollReveal>
          ) : (
            <ScrollRevealContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkflows.map((workflow: Workflow) => (
                <ScrollRevealItem key={workflow.id}>
                  <Card 
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setLocation(`/workflow-builder/${workflow.id}`)}
                  >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">
                          {getWorkflowIcon(workflow.nodes as any[])}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{workflow.name}</CardTitle>
                          <CardDescription className="line-clamp-2">
                            {workflow.description || "No description"}
                          </CardDescription>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger 
                          asChild
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button variant="ghost" size="sm">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                            </svg>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={(e) => {
                              e.stopPropagation();
                              setLocation(`/workflow-builder/${workflow.id}`);
                            }}
                          >
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={(e) => {
                              e.stopPropagation();
                              executeWorkflowMutation.mutate(workflow.id);
                            }}
                            disabled={workflow.status !== "active"}
                          >
                            Execute
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("Are you sure you want to delete this workflow?")) {
                                deleteWorkflowMutation.mutate(workflow.id);
                              }
                            }}
                            className="text-red-600"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge className={getStatusColor(workflow.status)}>
                        {workflow.status}
                      </Badge>
                      <div className="text-sm text-neutral-500">
                        {workflow.nodes ? (workflow.nodes as any[]).length : 0} nodes
                      </div>
                    </div>
                    <div className="mt-4 text-xs text-neutral-500">
                      Updated {new Date(workflow.updatedAt!).toLocaleDateString()}
                    </div>
                  </CardContent>
                  </Card>
                </ScrollRevealItem>
              ))}
            </ScrollRevealContainer>
          )}
        </main>
      </div>
    </div>
  );
}
