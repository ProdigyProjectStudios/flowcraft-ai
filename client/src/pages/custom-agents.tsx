import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import DashboardNavigation from "@/components/layout/dashboard-navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Plus, 
  Bot, 
  Play, 
  Edit, 
  Trash2, 
  Share2, 
  Eye,
  Brain,
  Database,
  MessageCircle,
  GitBranch,
  Zap,
  Settings,
  Sparkles
} from "lucide-react";

interface CustomAgent {
  id: string;
  name: string;
  description: string;
  type: string;
  model: string;
  promptTemplate: string;
  config: any;
  icon: string;
  color: string;
  isActive: boolean;
  isPublic: boolean;
  usageCount: number;
  createdAt: string;
  updatedAt: string;
}

const AGENT_TYPES = [
  { value: 'decision', label: 'Decision Agent', icon: Brain, description: 'Makes intelligent decisions based on criteria' },
  { value: 'data_processor', label: 'Data Processor', icon: Database, description: 'Processes and analyzes data' },
  { value: 'content_generator', label: 'Content Generator', icon: MessageCircle, description: 'Creates various types of content' },
  { value: 'workflow_orchestrator', label: 'Workflow Orchestrator', icon: GitBranch, description: 'Manages complex workflows' },
  { value: 'api_caller', label: 'API Caller', icon: Zap, description: 'Integrates with external APIs' },
  { value: 'custom', label: 'Custom Agent', icon: Bot, description: 'Specialized custom functionality' }
];

const AI_MODELS = [
  { value: 'openai', label: 'OpenAI GPT-4', description: 'High-quality text generation and reasoning' },
  { value: 'anthropic', label: 'Anthropic Claude', description: 'Advanced reasoning and safety-focused AI' },
  { value: 'gemini', label: 'Google Gemini', description: 'Multimodal AI with fast performance' }
];

const AGENT_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 
  'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
];

export default function CustomAgents() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingAgent, setEditingAgent] = useState<CustomAgent | null>(null);
  const [creatingDemo, setCreatingDemo] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: '',
    description: '',
    type: 'custom',
    model: 'openai',
    promptTemplate: 'You are a helpful AI assistant. Process the following input: {input}',
    config: { temperature: 0.7, maxTokens: 2000 },
    icon: 'Bot',
    color: 'bg-blue-500',
    isPublic: false
  });

  // Fetch user's custom agents
  const { data: customAgents = [], isLoading: agentsLoading } = useQuery<CustomAgent[]>({
    queryKey: ['/api/custom-agents'],
    enabled: isAuthenticated,
  });

  // Fetch public custom agents
  const { data: publicAgents = [] } = useQuery<CustomAgent[]>({
    queryKey: ['/api/custom-agents/public'],
    enabled: isAuthenticated,
  });

  // Create custom agent mutation
  const createAgentMutation = useMutation({
    mutationFn: async (agent: any) => {
      const response = await apiRequest('POST', '/api/custom-agents', agent);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Agent Created Successfully!",
        description: "Your custom AI agent is ready to use in workflows.",
      });
      setShowCreateDialog(false);
      setNewAgent({
        name: '',
        description: '',
        type: 'custom',
        model: 'openai',
        promptTemplate: 'You are a helpful AI assistant. Process the following input: {input}',
        config: { temperature: 0.7, maxTokens: 2000 },
        icon: 'Bot',
        color: 'bg-blue-500',
        isPublic: false
      });
      queryClient.invalidateQueries({ queryKey: ['/api/custom-agents'] });
    },
    onError: (error: any) => {
      toast({
        title: "Creation Failed",
        description: error.message || "Failed to create custom agent",
        variant: "destructive",
      });
    },
  });

  // Test agent mutation
  const testAgentMutation = useMutation({
    mutationFn: async ({ agentId, input }: { agentId: string; input: string }) => {
      const response = await apiRequest('POST', `/api/custom-agents/${agentId}/test`, { input });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Agent Test Successful!",
        description: `Agent "${data.agentName}" executed successfully.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Test Failed",
        description: error.message || "Failed to test agent",
        variant: "destructive",
      });
    },
  });

  // Delete agent mutation
  const deleteAgentMutation = useMutation({
    mutationFn: async (agentId: string) => {
      await apiRequest('DELETE', `/api/custom-agents/${agentId}`);
    },
    onSuccess: () => {
      toast({
        title: "Agent Deleted",
        description: "Custom agent has been removed.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/custom-agents'] });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion Failed",
        description: error.message || "Failed to delete agent",
        variant: "destructive",
      });
    },
  });

  const handleCreateAgent = () => {
    if (!newAgent.name || !newAgent.promptTemplate) {
      toast({
        title: "Missing Information",
        description: "Please provide agent name and prompt template.",
        variant: "destructive",
      });
      return;
    }
    createAgentMutation.mutate(newAgent);
  };

  const handleTestAgent = (agent: CustomAgent) => {
    const testInputValue = `Test execution for ${agent.name} at ${new Date().toLocaleTimeString()}`;
    testAgentMutation.mutate({ agentId: agent.id, input: testInputValue });
  };

  const createDemoAgents = async () => {
    setCreatingDemo(true);
    try {
      const response = await apiRequest('POST', '/api/custom-agents/create-demo');
      const result = await response.json();
      toast({
        title: "Demo Agents Created!",
        description: `Successfully created ${result.count} demo custom agents`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/custom-agents'] });
    } catch (error) {
      toast({
        title: "Error Creating Demo Agents",
        description: "Failed to create demo agents. Please try again.",
        variant: "destructive",
      });
    } finally {
      setCreatingDemo(false);
    }
  };

  const getAgentTypeIcon = (type: string) => {
    const agentType = AGENT_TYPES.find(t => t.value === type);
    return agentType ? agentType.icon : Bot;
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardNavigation />
      
      <main className="container mx-auto px-4 py-8 pt-20 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Custom AI Agents</h1>
            <p className="text-sm md:text-base text-gray-400">Create and manage your own specialized AI agents for workflows</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 justify-center md:justify-end">
            {customAgents.length === 0 && (
              <Button 
                onClick={createDemoAgents}
                variant="outline"
                disabled={creatingDemo}
                className="border-gray-600 hover:bg-gray-800 w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {creatingDemo ? "Creating..." : "Create Demo Agents"}
              </Button>
            )}
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Agent
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-900 border-gray-700 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-white">Create Custom AI Agent</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-white">Agent Name</Label>
                    <Input
                      id="name"
                      value={newAgent.name}
                      onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                      className="bg-gray-800 border-gray-600 text-white"
                      placeholder="My Custom Agent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="type" className="text-white">Agent Type</Label>
                    <Select value={newAgent.type} onValueChange={(value) => setNewAgent({ ...newAgent, type: value })}>
                      <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {AGENT_TYPES.map((type) => (
                          <SelectItem key={type.value} value={type.value} className="text-white">
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-white">Description</Label>
                  <Textarea
                    id="description"
                    value={newAgent.description}
                    onChange={(e) => setNewAgent({ ...newAgent, description: e.target.value })}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="Describe what your agent does..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="model" className="text-white">AI Model</Label>
                  <Select value={newAgent.model} onValueChange={(value) => setNewAgent({ ...newAgent, model: value })}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      {AI_MODELS.map((model) => (
                        <SelectItem key={model.value} value={model.value} className="text-white">
                          {model.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="promptTemplate" className="text-white">Prompt Template</Label>
                  <Textarea
                    id="promptTemplate"
                    value={newAgent.promptTemplate}
                    onChange={(e) => setNewAgent({ ...newAgent, promptTemplate: e.target.value })}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="You are an expert {role}. Process this input: {input}"
                    rows={4}
                  />
                  <p className="text-sm text-gray-400 mt-1">Use {"{input}"} to reference workflow input data</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="color" className="text-white">Agent Color</Label>
                    <div className="flex gap-2 mt-2">
                      {AGENT_COLORS.map((color) => (
                        <button
                          key={color}
                          onClick={() => setNewAgent({ ...newAgent, color })}
                          className={`w-8 h-8 rounded-full ${color} ${
                            newAgent.color === color ? 'ring-2 ring-white' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newAgent.isPublic}
                      onCheckedChange={(checked) => setNewAgent({ ...newAgent, isPublic: checked })}
                    />
                    <Label className="text-white">Make Public</Label>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreateAgent}
                    disabled={createAgentMutation.isPending}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {createAgentMutation.isPending ? 'Creating...' : 'Create Agent'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          </div>
        </div>

        {/* Your Custom Agents */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Your Custom Agents</h2>
          {agentsLoading ? (
            <div className="text-gray-400">Loading your agents...</div>
          ) : customAgents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customAgents.map((agent) => {
                const IconComponent = getAgentTypeIcon(agent.type);
                return (
                  <Card key={agent.id} className="bg-gray-900/80 border-gray-700 hover:border-gray-600 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-md ${agent.color}`}>
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-white text-sm">{agent.name}</CardTitle>
                            <p className="text-xs text-gray-400">{agent.type.replace('_', ' ')}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {agent.isPublic && <Share2 className="w-3 h-3 text-green-400" />}
                          <Badge variant="secondary" className="text-xs">
                            {agent.model}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-300 mb-3 line-clamp-2">{agent.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                        <span>Used {agent.usageCount} times</span>
                        <span>{new Date(agent.createdAt).toLocaleDateString()}</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTestAgent(agent)}
                          disabled={testAgentMutation.isPending}
                          className="flex-1"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Test
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteAgentMutation.mutate(agent.id)}
                          disabled={deleteAgentMutation.isPending}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="flex justify-center">
              <Card className="bg-gray-900/50 border-gray-700 border-dashed w-full max-w-md">
                <CardContent className="py-8 sm:py-12 text-center">
                  <Bot className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-medium text-white mb-2">No Custom Agents Yet</h3>
                  <p className="text-sm sm:text-base text-gray-400 mb-4 px-4">Create your first custom AI agent to get started</p>
                  <Button onClick={() => setShowCreateDialog(true)} className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto mx-4 sm:mx-0">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Agent
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Public Agents Library */}
        {publicAgents.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Public Agent Library</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publicAgents.map((agent) => {
                const IconComponent = getAgentTypeIcon(agent.type);
                return (
                  <Card key={agent.id} className="bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-md ${agent.color}`}>
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-white text-sm">{agent.name}</CardTitle>
                            <p className="text-xs text-gray-400">{agent.type.replace('_', ' ')}</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {agent.model}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-300 mb-3 line-clamp-2">{agent.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                        <span>Used {agent.usageCount} times</span>
                        <span>Public</span>
                      </div>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleTestAgent(agent)}
                        disabled={testAgentMutation.isPending}
                        className="w-full"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}