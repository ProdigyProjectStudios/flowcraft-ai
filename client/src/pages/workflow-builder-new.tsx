import { useState, useCallback, useEffect } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import DashboardNavigation from "@/components/layout/dashboard-navigation";

import ReactFlow, {
  Node,
  Edge,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Controls,
  Background,
  MiniMap,
  Panel,
  Handle,
} from "reactflow";
import "reactflow/dist/style.css";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Brain, 
  Bot, 
  Play, 
  Save, 
  Settings, 
  Zap,
  Database,
  MessageCircle,
  GitBranch,
  ArrowRight,
  RotateCcw,
  Copy,
  Download,
  Upload,
  Plus
} from "lucide-react";

// Helper function to get icon for agent type
const getIcon = (agentType: string) => {
  switch (agentType) {
    case 'decision-agent': return Brain;
    case 'data-processor': return Database;
    case 'content-generator': return MessageCircle;
    case 'workflow-orchestrator': return GitBranch;
    case 'api-caller': return Zap;
    case 'gemini-analyzer': return Database;
    case 'gemini-creative': return MessageCircle;
    default: return Bot;
  }
};

// Custom node component for AI agents with enhanced desktop design
const AIAgentNode = ({ data, selected }: { data: any; selected: boolean }) => {
  const Icon = getIcon(data.agentId);

  return (
    <div className={`
      bg-gray-900/95 backdrop-blur-xl rounded-lg p-3 min-w-[170px] max-w-[170px] 
      transition-all duration-200 shadow-xl
      ${selected 
        ? 'border-2 border-blue-400 shadow-blue-400/40 scale-105' 
        : 'border border-gray-700 hover:border-blue-500/50 hover:shadow-blue-500/20'
      }
    `}>
      {/* Input Handle - left side */}
      <Handle
        type="target"
        position="left"
        className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 border-2 border-gray-900 !left-[-6px] transition-transform hover:scale-125"
      />
      
      <div className="flex items-center gap-2 mb-1.5">
        <div className={`p-1.5 rounded-md ${
          data.model === 'openai' ? 'bg-green-500/20' : 
          data.model === 'gemini' ? 'bg-purple-500/20' :
          'bg-blue-500/20'
        }`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-xs truncate">{data.label}</h3>
          <Badge 
            variant="secondary" 
            className={`text-[10px] px-1.5 py-0 mt-0.5 ${
              data.model === 'openai' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
              data.model === 'gemini' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
              'bg-blue-500/20 text-blue-400 border-blue-500/30'
            }`}
          >
            {data.model?.toUpperCase() || 'AI'}
          </Badge>
        </div>
      </div>
      <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      
      {/* Status indicator */}
      {data.status && (
        <div className="mt-2 flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${
            data.status === 'ready' ? 'bg-green-500 animate-pulse' :
            data.status === 'processing' ? 'bg-yellow-500 animate-pulse' :
            'bg-gray-500'
          }`} />
          <span className="text-xs text-gray-500 capitalize">{data.status}</span>
        </div>
      )}

      {/* Output Handle - right side */}
      <Handle
        type="source"
        position="right"
        className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-gray-900 !right-[-6px] transition-transform hover:scale-125"
      />
    </div>
  );
};

const nodeTypes = {
  aiAgent: AIAgentNode,
};

export default function WorkflowBuilder() {
  const { id } = useParams();
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [workflow, setWorkflow] = useState({ name: "", description: "", status: "draft" });
  const [showExecutionDialog, setShowExecutionDialog] = useState(false);
  const [executionResult, setExecutionResult] = useState<any>(null);

  // Available AI agents (built-in)
  const { data: agents } = useQuery({
    queryKey: ['/api/ai-agents'],
    enabled: isAuthenticated,
  });

  // Available custom agents
  const { data: customAgents = [] } = useQuery({
    queryKey: ['/api/custom-agents'],
    enabled: isAuthenticated,
  });

  // Load existing workflow if editing
  const { data: existingWorkflow, isLoading: workflowLoading } = useQuery({
    queryKey: ['/api/workflows', id],
    enabled: !!id && isAuthenticated,
  });

  useEffect(() => {
    if (existingWorkflow) {
      setWorkflow(existingWorkflow);
      if (existingWorkflow.nodes) setNodes(existingWorkflow.nodes);
      if (existingWorkflow.edges) setEdges(existingWorkflow.edges);
    }
  }, [existingWorkflow, setNodes, setEdges]);

  // Handle connecting nodes
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Delete functionality
  const onNodesDelete = useCallback(
    (deleted: Node[]) => {
      setNodes((nds) => nds.filter((node) => !deleted.find((d) => d.id === node.id)));
      setEdges((eds) => eds.filter((edge) => 
        !deleted.find((d) => d.id === edge.source || d.id === edge.target)
      ));
    },
    [setNodes, setEdges]
  );

  const onEdgesDelete = useCallback(
    (deleted: Edge[]) => {
      setEdges((eds) => eds.filter((edge) => !deleted.find((d) => d.id === edge.id)));
    },
    [setEdges]
  );



  // Handle drag and drop from palette
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const agentData = event.dataTransfer.getData('application/reactflow');

      if (!agentData) return;

      const agent = JSON.parse(agentData);
      const position = {
        x: event.clientX - reactFlowBounds.left - 100,
        y: event.clientY - reactFlowBounds.top - 50,
      };

      const newNode: Node = {
        id: `${agent.id}-${Date.now()}`,
        type: 'aiAgent',
        position,
        data: {
          label: agent.name,
          description: agent.description,
          agentId: agent.id, // Fixed: use agentId instead of agentType
          model: agent.model,
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  // Save workflow mutation
  const saveWorkflowMutation = useMutation({
    mutationFn: async () => {
      const workflowData = {
        ...workflow,
        nodes,
        edges,
      };

      if (id) {
        const response = await apiRequest('PUT', `/api/workflows/${id}`, workflowData);
        return response.json();
      } else {
        const response = await apiRequest('POST', '/api/workflows', workflowData);
        return response.json();
      }
    },
    onSuccess: () => {
      toast({
        title: "Workflow Saved",
        description: "Your workflow has been saved successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/workflows'] });
    },
    onError: (error) => {
      toast({
        title: "Save Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Execute workflow mutation
  const executeWorkflowMutation = useMutation({
    mutationFn: async () => {
      // First save the workflow with current nodes and edges
      const workflowData = {
        name: workflow.name || "Test Workflow",
        description: workflow.description || "Testing AI agents",
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          data: node.data,
          position: node.position
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle
        })),
        status: "active"
      };

      // Save the workflow first
      const saveResponse = await apiRequest('POST', '/api/workflows', workflowData);
      const savedWorkflow = await saveResponse.json();
      
      // Then execute it with test input
      const executeResponse = await apiRequest('POST', `/api/workflows/${savedWorkflow.id}/execute`, {
        input: { text: workflow.description || "Analyze quarterly sales performance and recommend growth strategies" }
      });
      return executeResponse.json();
    },
    onSuccess: (data) => {
      const output = data.output || "No output generated";
      const preview = typeof output === 'object' ? JSON.stringify(output).substring(0, 150) : String(output).substring(0, 150);
      toast({
        title: "Workflow Executed Successfully!",
        description: `AI agents processed the workflow. Output: ${preview}...`,
      });
      // Show execution results
      setExecutionResult(data);
      setShowExecutionDialog(true);
      // Refresh executions list
      queryClient.invalidateQueries({ queryKey: ['/api/workflows'] });
    },
    onError: (error) => {
      toast({
        title: "Execution Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Additional workflow functionality
  const exportWorkflow = () => {
    const workflowData = {
      name: workflow.name,
      description: workflow.description,
      nodes,
      edges,
      exportedAt: new Date().toISOString()
    };
    const dataStr = JSON.stringify(workflowData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${workflow.name || 'workflow'}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Workflow Exported",
      description: `Downloaded ${exportFileDefaultName}`,
    });
  };

  const importWorkflow = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const workflowData = JSON.parse(e.target?.result as string);
            setWorkflow({ 
              name: workflowData.name || "Imported Workflow", 
              description: workflowData.description || "",
              status: "draft"
            });
            setNodes(workflowData.nodes || []);
            setEdges(workflowData.edges || []);
            toast({
              title: "Workflow Imported",
              description: "Successfully loaded workflow from file",
            });
          } catch (error) {
            toast({
              title: "Import Failed",
              description: "Invalid workflow file format",
              variant: "destructive",
            });
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const duplicateWorkflow = () => {
    const newNodes = nodes.map(node => ({
      ...node,
      id: `${node.id}-copy-${Date.now()}`,
      position: { x: node.position.x + 50, y: node.position.y + 50 }
    }));
    const newEdges = edges.map(edge => ({
      ...edge,
      id: `${edge.id}-copy`,
      source: `${edge.source}-copy-${Date.now()}`,
      target: `${edge.target}-copy-${Date.now()}`
    }));
    setNodes([...nodes, ...newNodes]);
    setEdges([...edges, ...newEdges]);
    toast({
      title: "Workflow Duplicated",
      description: "Created copy of current workflow",
    });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Delete' || event.key === 'Backspace') {
        const selectedNodes = nodes.filter(node => node.selected);
        const selectedEdges = edges.filter(edge => edge.selected);
        if (selectedNodes.length > 0) onNodesDelete(selectedNodes);
        if (selectedEdges.length > 0) onEdgesDelete(selectedEdges);
      }
      if (event.ctrlKey || event.metaKey) {
        if (event.key === 's') {
          event.preventDefault();
          saveWorkflowMutation.mutate();
        }
        if (event.key === 'r') {
          event.preventDefault();
          if (nodes.length > 0) executeWorkflowMutation.mutate();
        }
        if (event.key === 'e') {
          event.preventDefault();
          if (nodes.length > 0) exportWorkflow();
        }
        if (event.key === 'i') {
          event.preventDefault();
          importWorkflow();
        }
        if (event.key === 'd') {
          event.preventDefault();
          if (nodes.length > 0) duplicateWorkflow();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nodes, edges, onNodesDelete, onEdgesDelete, saveWorkflowMutation, executeWorkflowMutation]);

  if (!isAuthenticated || isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Builder" />
      
      {/* Enhanced Desktop Layout */}
      <div className="h-[calc(100vh-64px)] flex relative">
        {/* Left Panel - AI Agents Palette */}
        <div className="w-56 xl:w-64 flex-shrink-0 bg-gray-900/95 border-r border-white/10 flex flex-col">
          <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                <Bot className="w-4 h-4 text-white" />
              </div>
              AI Agent Library
            </h2>
            <p className="text-xs text-gray-500 mt-1">Drag agents to build your workflow</p>
          </div>
        
        <ScrollArea className="flex-1 p-3">
          {/* Built-in AI Agents */}
          <div className="mb-4">
            <h3 className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-2 uppercase tracking-wider">
              <div className="w-1 h-3 bg-blue-500 rounded"></div>
              Core AI Agents
            </h3>
            <div className="space-y-2">
              {agents?.map((agent: any) => (
                <div
                  key={agent.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('application/reactflow', JSON.stringify(agent));
                  }}
                  className="group p-3 rounded-lg bg-gray-800/50 border border-gray-700/50 cursor-grab hover:bg-gray-800/80 hover:border-blue-500/40 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 ${
                      agent.model === 'openai' ? 'bg-gradient-to-br from-green-500 to-green-600' : 
                      agent.model === 'gemini' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                      'bg-gradient-to-br from-blue-500 to-blue-600'
                    } flex items-center justify-center`}>
                      {(() => {
                        const IconComponent = getIcon(agent.id);
                        return <IconComponent className="w-4 h-4 text-white" />;
                      })()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-xs text-white truncate">{agent.name}</h3>
                      <Badge 
                        variant="secondary" 
                        className={`text-[10px] px-1.5 py-0 h-4 mt-0.5 ${
                          agent.model === 'openai' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                          agent.model === 'gemini' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                          'bg-blue-500/20 text-blue-400 border-blue-500/30'
                        }`}
                      >
                        {agent.model === 'openai' ? 'GPT-4' : 
                         agent.model === 'gemini' ? 'Gemini Pro' : 
                         'Claude 3'}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{agent.description}</p>
                  <div className="mt-1.5 pt-1.5 border-t border-gray-700/30">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-500">Drag to canvas</span>
                      <ArrowRight className="w-3 h-3 text-gray-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Agents */}
          {customAgents.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-gray-400 flex items-center gap-2 uppercase tracking-wider">
                  <div className="w-1 h-3 bg-orange-500 rounded"></div>
                  Custom Agents
                </h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => window.location.href = '/custom-agents'}
                  className="text-[10px] text-blue-400 hover:text-blue-300 p-1 h-auto"
                >
                  <Plus className="w-3 h-3 mr-0.5" />
                  New
                </Button>
              </div>
              <div className="space-y-2">
                {customAgents.map((agent: any) => (
                  <div
                    key={agent.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/reactflow', JSON.stringify({
                        id: agent.id,
                        name: agent.name,
                        description: agent.description,
                        model: agent.model,
                        type: 'custom'
                      }));
                    }}
                    className="group p-3 rounded-lg bg-orange-900/10 border border-orange-700/20 cursor-grab hover:bg-orange-900/20 hover:border-orange-500/40 transition-all duration-200"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-xs text-white truncate">{agent.name}</h3>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-orange-500/20 text-orange-400 border-orange-500/30">
                            Custom
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{agent.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Custom Agents CTA */}
          {customAgents.length === 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-2 uppercase tracking-wider">
                <div className="w-1 h-3 bg-orange-500 rounded"></div>
                Custom Agents
              </h3>
              <div className="border border-dashed border-orange-500/20 rounded-lg p-4 text-center bg-orange-900/5">
                <Bot className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                <p className="text-[11px] text-gray-500 mb-3">Build specialized AI agents</p>
                <Button
                  size="sm"
                  onClick={() => window.location.href = '/custom-agents'}
                  className="h-7 text-xs bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Create Agent
                </Button>
              </div>
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* Top Bar - Compact single row */}
        <div className="h-12 flex-shrink-0 bg-gray-900/95 border-b border-white/10 flex items-center gap-3 px-4">
          <Input
            value={workflow.name}
            onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Untitled Workflow"
            className="bg-transparent border-none text-sm font-semibold text-white placeholder:text-gray-500 focus-visible:ring-0 w-48 p-0"
          />
          <Badge 
            variant={workflow.status === "active" ? "default" : "secondary"}
            className={`text-[10px] ${workflow.status === "active" ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-gray-500/20 text-gray-400 border-gray-600"}`}
          >
            {workflow.status}
          </Badge>
          <span className="text-[10px] text-gray-500">{nodes.length} nodes · {edges.length} connections</span>

          <div className="flex-1" />

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-gray-400 hover:text-white" onClick={() => { setNodes([]); setEdges([]); setWorkflow({ name: "", description: "", status: "draft" }); }}>
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-gray-400 hover:text-white" onClick={duplicateWorkflow} disabled={nodes.length === 0}>
              <Copy className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-gray-400 hover:text-white" onClick={exportWorkflow} disabled={nodes.length === 0}>
              <Download className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-gray-400 hover:text-white" onClick={importWorkflow}>
              <Upload className="w-3.5 h-3.5" />
            </Button>
            <div className="w-px h-5 bg-gray-700 mx-1" />
            <Button
              size="sm"
              onClick={() => executeWorkflowMutation.mutate()}
              disabled={nodes.length === 0 || executeWorkflowMutation.isPending}
              className="h-7 px-3 text-xs bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Play className="w-3 h-3 mr-1" />
              {executeWorkflowMutation.isPending ? "Running..." : "Run"}
            </Button>
            <Button
              size="sm"
              onClick={() => saveWorkflowMutation.mutate()}
              disabled={saveWorkflowMutation.isPending}
              className="h-7 px-3 text-xs bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              <Save className="w-3 h-3 mr-1" />
              {saveWorkflowMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>

        {/* ReactFlow Canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodesDelete={onNodesDelete}
            onEdgesDelete={onEdgesDelete}
            nodeTypes={nodeTypes}
            defaultViewport={{ x: 0, y: 0, zoom: 0.65 }}
            deleteKeyCode="Delete"
            multiSelectionKeyCode="Shift"
            className="bg-transparent"
            style={{ width: '100%', height: '100%' }}
            proOptions={{ hideAttribution: true }}
          >
            <Background 
              color="#1e293b" 
              gap={24} 
              size={1.5}
              style={{ opacity: 0.3 }}
            />
            <Controls 
              className="bg-gray-900/95 backdrop-blur-xl border border-blue-500/20 shadow-xl" 
              showInteractive={false}
            />
            <MiniMap 
              className="bg-gray-900/95 backdrop-blur-xl border border-blue-500/20 shadow-xl" 
              nodeColor={(node) => {
                const data = node.data as any;
                if (data.model === 'openai') return '#10b981';
                if (data.model === 'gemini') return '#8b5cf6';
                return '#3b82f6';
              }}
              maskColor="rgba(0, 0, 0, 0.85)"
              pannable
              zoomable
            />
            
            {/* Instructions Panel - Compact */}
            {nodes.length === 0 && (
              <Panel position="middle-center">
                <div className="bg-gray-900/95 backdrop-blur-xl border border-blue-500/15 rounded-2xl shadow-2xl max-w-md p-6 pointer-events-none">
                  <div className="text-center mb-5">
                    <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-blue-500/15 to-purple-500/15 rounded-xl mb-3">
                      <Brain className="w-8 h-8 text-blue-400" />
                    </div>
                    <h2 className="text-lg font-bold text-white mb-1">
                      AI Workflow Builder
                    </h2>
                    <p className="text-sm text-gray-400">
                      Drag agents from the left panel to start building
                    </p>
                  </div>
                  
                  <div className="flex gap-2 justify-center mb-4">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 rounded-lg border border-green-500/15">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-xs text-green-400">GPT-4</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 rounded-lg border border-blue-500/15">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-xs text-blue-400">Claude 3</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/10 rounded-lg border border-purple-500/15">
                      <div className="w-2 h-2 rounded-full bg-purple-500" />
                      <span className="text-xs text-purple-400">Gemini</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center text-[10px] text-gray-500">
                    <span><kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Del</kbd> Delete</span>
                    <span><kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Ctrl+S</kbd> Save</span>
                    <span><kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Ctrl+R</kbd> Run</span>
                  </div>
                </div>
              </Panel>
            )}
            
            {/* Workflow Stats Panel */}
            {nodes.length > 0 && (
              <Panel position="top-left" className="bg-gray-900/90 border border-white/10 rounded-lg p-3">
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <span>Agents: {nodes.length}</span>
                  <span>Connections: {edges.length}</span>
                  <span>Status: {workflow.status}</span>
                </div>
              </Panel>
            )}
          </ReactFlow>
        </div>
      </div>

      {/* Right Panel - Workflow Settings */}
      <div className="w-52 xl:w-60 flex-shrink-0 bg-gray-900/95 border-l border-white/10 flex flex-col overflow-hidden">
        <div className="px-3 py-3 border-b border-white/10 bg-gradient-to-r from-purple-600/10 to-pink-600/10 flex-shrink-0">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
              <Settings className="w-4 h-4 text-white" />
            </div>
            Settings
          </h3>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-3 space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-400 mb-1.5 block">Description</label>
              <Textarea
                value={workflow.description}
                onChange={(e) => setWorkflow(prev => ({ ...prev, description: e.target.value }))}
                placeholder="What does this workflow do..."
                className="bg-gray-800/50 border-white/10 text-white placeholder:text-gray-500 text-xs"
                rows={2}
              />
            </div>
            
            <div>
              <label className="text-xs font-medium text-gray-400 mb-1.5 block">Status</label>
              <div className="flex gap-1.5">
                {['draft', 'active', 'paused'].map((status) => (
                  <Button
                    key={status}
                    variant={workflow.status === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setWorkflow(prev => ({ ...prev, status }))}
                    className={`h-7 px-2.5 text-[11px] flex-1 ${workflow.status === status 
                      ? "bg-blue-600 text-white" 
                      : "border-white/15 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Stats</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-gray-800/40 rounded-lg p-2.5 border border-gray-700/50">
                  <span className="text-[10px] text-gray-500 block">Nodes</span>
                  <span className="text-lg font-bold text-white">{nodes.length}</span>
                </div>
                <div className="bg-gray-800/40 rounded-lg p-2.5 border border-gray-700/50">
                  <span className="text-[10px] text-gray-500 block">Links</span>
                  <span className="text-lg font-bold text-white">{edges.length}</span>
                </div>
              </div>
            </div>
            
            <div className="pt-3 border-t border-gray-700/50">
              <h4 className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Quick Actions</h4>
              <div className="space-y-1.5">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start h-7 text-[11px] border-blue-500/20 text-blue-400 hover:bg-blue-500/10"
                  onClick={() => executeWorkflowMutation.mutate()}
                  disabled={nodes.length === 0}
                >
                  <Zap className="w-3 h-3 mr-1.5" />
                  Test Run
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start h-7 text-[11px] border-purple-500/20 text-purple-400 hover:bg-purple-500/10"
                  onClick={duplicateWorkflow}
                  disabled={nodes.length === 0}
                >
                  <Copy className="w-3 h-3 mr-1.5" />
                  Duplicate
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start h-7 text-[11px] border-green-500/20 text-green-400 hover:bg-green-500/10"
                  onClick={exportWorkflow}
                  disabled={nodes.length === 0}
                >
                  <Download className="w-3 h-3 mr-1.5" />
                  Export JSON
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
      </div>

      {/* Execution Results Dialog */}
      <Dialog open={showExecutionDialog} onOpenChange={setShowExecutionDialog}>
        <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold flex items-center gap-2">
              <Play className="w-5 h-5 text-green-400" />
              Workflow Execution Results
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              View the output from your AI workflow execution
            </DialogDescription>
          </DialogHeader>
          
          {executionResult && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400 mb-1">Status</p>
                  <Badge className={executionResult.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}>
                    {executionResult.status}
                  </Badge>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400 mb-1">Credits Used</p>
                  <p className="font-semibold">{executionResult.creditsUsed || 0}</p>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Execution Output</h4>
                <ScrollArea className="h-[300px] w-full">
                  <pre className="text-sm text-gray-200 whitespace-pre-wrap">
                    {typeof executionResult.output === 'object' 
                      ? JSON.stringify(executionResult.output, null, 2)
                      : executionResult.output || 'No output generated'}
                  </pre>
                </ScrollArea>
              </div>

              {executionResult.executionTime && (
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-sm text-gray-400 mb-1">Execution Time</p>
                  <p className="font-semibold">{executionResult.executionTime}ms</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}