import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import WorkflowCanvas from "@/components/workflow/workflow-canvas";
import NodePalette from "@/components/workflow/node-palette";
import PremiumNodePalette from "@/components/workflow/premium-node-palette";
import PremiumWorkflowCanvas from "@/components/workflow/premium-workflow-canvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import GlassEffect from "@/components/effects/glass-effect";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";
import { Brain, LogOut, Save, Play, Download, Monitor } from "lucide-react";
import type { Workflow } from "@shared/schema";

interface WorkflowBuilderProps {
  id?: string;
}

export default function WorkflowBuilder({ id }: WorkflowBuilderProps) {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [workflow, setWorkflow] = useState<Partial<Workflow>>({
    name: "Untitled Workflow",
    description: "",
    nodes: [],
    edges: [],
    status: "draft",
  });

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

  // Load existing workflow if id is provided
  const { data: existingWorkflow, isLoading: workflowLoading } = useQuery({
    queryKey: ["/api/workflows", id],
    enabled: !!id && isAuthenticated,
    retry: false,
  });

  useEffect(() => {
    if (existingWorkflow) {
      setWorkflow(existingWorkflow);
    }
  }, [existingWorkflow]);

  // Save workflow mutation
  const saveWorkflowMutation = useMutation({
    mutationFn: async (workflowData: Partial<Workflow>) => {
      if (id) {
        return await apiRequest("PUT", `/api/workflows/${id}`, workflowData);
      } else {
        return await apiRequest("POST", "/api/workflows", workflowData);
      }
    },
    onSuccess: (response) => {
      const savedWorkflow = response.json();
      setWorkflow(savedWorkflow);
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
      toast({
        title: "Workflow Saved",
        description: "Your workflow has been saved successfully.",
      });
      
      // Navigate to the workflow with ID if it's a new workflow
      if (!id && savedWorkflow.id) {
        setLocation(`/workflow-builder/${savedWorkflow.id}`);
      }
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
        title: "Save Failed",
        description: "Failed to save workflow. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Execute workflow mutation
  const executeWorkflowMutation = useMutation({
    mutationFn: async (input: any) => {
      if (!id) throw new Error("Cannot execute unsaved workflow");
      return await apiRequest("POST", `/api/workflows/${id}/execute`, { input });
    },
    onSuccess: () => {
      toast({
        title: "Workflow Executed",
        description: "Your workflow has been executed successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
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

  const handleNodesChange = useCallback((nodes: any[]) => {
    setWorkflow(prev => ({ ...prev, nodes }));
  }, []);

  const handleEdgesChange = useCallback((edges: any[]) => {
    setWorkflow(prev => ({ ...prev, edges }));
  }, []);

  const handleSave = () => {
    saveWorkflowMutation.mutate(workflow);
  };

  const handleExecute = () => {
    if (!id) {
      toast({
        title: "Save First",
        description: "Please save the workflow before executing it.",
        variant: "destructive",
      });
      return;
    }
    executeWorkflowMutation.mutate({});
  };

  const toggleStatus = () => {
    const newStatus = workflow.status === "active" ? "paused" : "active";
    const updatedWorkflow = { ...workflow, status: newStatus };
    setWorkflow(updatedWorkflow);
    if (id) {
      saveWorkflowMutation.mutate(updatedWorkflow);
    }
  };

  if (isLoading || workflowLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading workflow builder...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Show desktop-only message on mobile screens
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Monitor className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Desktop Required
          </h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            The Workflow Builder requires a desktop or laptop computer for the best experience with drag-and-drop functionality and detailed node editing.
          </p>
          <p className="text-sm text-gray-400 mb-8">
            Please open this page on a desktop device to build and edit workflows.
          </p>
          <Button 
            onClick={() => setLocation('/dashboard')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Return to Dashboard
          </Button>
        </div>
        <MobileHamburgerMenu />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#080810] overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Compact top nav */}
        <GlassEffect className="glass-nav border-none flex-shrink-0">
          <TopBar
            title="Workflow Builder"
            subtitle="Design and configure your AI workflow"
          />
        </GlassEffect>

        {/* Single-row workflow toolbar */}
        <div className="flex-shrink-0 flex items-center gap-3 px-5 py-2.5 border-b border-white/8 bg-[#0A0A12]">
          <Input
            value={workflow.name || ""}
            onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
            className="flex-1 max-w-xs h-8 text-sm font-semibold bg-white/5 border-white/10 text-white placeholder:text-neutral-500 focus-visible:ring-0 focus:border-blue-500/50"
            placeholder="Workflow Name"
          />
          <Badge
            variant={workflow.status === "active" ? "default" : "secondary"}
            className={workflow.status === "active"
              ? "gradient-accent text-white border-0 text-xs"
              : "bg-white/8 text-neutral-400 border-white/10 text-xs"}
          >
            {workflow.status}
          </Badge>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleStatus}
              disabled={!id}
              className="h-8 px-3 text-xs bg-white/5 border-white/10 text-white hover:bg-white/10"
            >
              {workflow.status === "active" ? "Pause" : "Activate"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExecute}
              disabled={!id || executeWorkflowMutation.isPending}
              className="h-8 px-3 text-xs bg-white/5 border-white/10 text-white hover:bg-white/10"
            >
              {executeWorkflowMutation.isPending ? "Executing..." : "Test Run"}
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={saveWorkflowMutation.isPending}
              className="h-8 px-4 text-xs btn-premium"
            >
              <Save className="w-3.5 h-3.5 mr-1.5" />
              {saveWorkflowMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>

        {/* Main builder area */}
        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* Node palette — fixed width, scrollable */}
          <div className="w-64 flex-shrink-0 overflow-hidden">
            <PremiumNodePalette />
          </div>

          {/* Canvas — fills remaining space */}
          <div className="flex-1 overflow-hidden min-w-0">
            <PremiumWorkflowCanvas
              nodes={(workflow.nodes as any[]) || []}
              edges={(workflow.edges as any[]) || []}
              onNodesChange={handleNodesChange}
              onEdgesChange={handleEdgesChange}
              onExecute={handleExecute}
              onSave={handleSave}
              isExecuting={executeWorkflowMutation.isPending}
              isSaving={saveWorkflowMutation.isPending}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
