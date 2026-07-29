import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import { 
  Brain,
  MessageSquare,
  BarChart,
  FileText,
  Zap,
  Cpu,
  Play,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";

interface TestResult {
  agentId: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  input: string;
  output?: any;
  executionTime?: number;
  error?: string;
}

export default function TestAI() {
  const { isAuthenticated } = useAuth();
  const [testInput, setTestInput] = useState("Analyze the market potential for launching an AI-powered customer service platform in 2025");
  const [results, setResults] = useState<{ [key: string]: TestResult }>({});

  const aiAgents = [
    {
      id: "decision-agent",
      name: "Decision Agent",
      description: "Makes autonomous business decisions with confidence scores and alternatives",
      icon: Brain,
      color: "bg-blue-500",
      testPrompt: "Should we launch our AI product in Q2 2025? Consider market conditions, competition, and resources."
    },
    {
      id: "content-generator", 
      name: "Content Generator",
      description: "Creates marketing content, blog posts, emails with brand consistency",
      icon: MessageSquare,
      color: "bg-green-500",
      testPrompt: "Create a compelling product announcement for our new AI workflow platform"
    },
    {
      id: "data-processor",
      name: "Data Processor", 
      description: "Analyzes business data and generates actionable insights with recommendations",
      icon: BarChart,
      color: "bg-purple-500",
      testPrompt: "Analyze customer satisfaction data: 85% positive reviews, 12% neutral, 3% negative. Average response time: 2.3 hours"
    },
    {
      id: "workflow-orchestrator",
      name: "Workflow Orchestrator",
      description: "Manages complex workflows and coordinates multiple AI agents",
      icon: Zap,
      color: "bg-orange-500", 
      testPrompt: "Plan a multi-step workflow for onboarding new enterprise customers"
    },
    {
      id: "smart-api-caller",
      name: "Smart API Caller",
      description: "Intelligently calls external APIs with error handling and retries",
      icon: Cpu,
      color: "bg-red-500",
      testPrompt: "Find the current price of Bitcoin and provide market analysis"
    },
    {
      id: "gemini-analyzer",
      name: "Gemini Analyzer", 
      description: "Advanced analysis using Google's Gemini AI for complex reasoning",
      icon: FileText,
      color: "bg-indigo-500",
      testPrompt: "Perform deep analysis of this business scenario and provide strategic recommendations"
    }
  ];

  const testAgent = async (agentId: string, customInput?: string) => {
    const input = customInput || testInput;
    
    setResults(prev => ({
      ...prev,
      [agentId]: { agentId, status: 'running', input }
    }));

    try {
      const startTime = Date.now();
      
      const response = await apiRequest("POST", `/api/ai-agents/${agentId}/execute`, {
        prompt: input,
        context: "Live testing from AI demo page"
      });

      // Parse JSON from the response
      const data = await response.json();

      const executionTime = Date.now() - startTime;

      console.log('AI Agent Response:', data);
      console.log('AI Agent Response Type:', typeof data);
      console.log('AI Agent Response Keys:', Object.keys(data || {}));
      
      // Extract the actual result from the response
      const actualResult = data?.result || data?.data || data;
      
      setResults(prev => ({
        ...prev,
        [agentId]: { 
          agentId, 
          status: 'completed', 
          input,
          output: actualResult,
          executionTime
        }
      }));
    } catch (error: any) {
      setResults(prev => ({
        ...prev,
        [agentId]: { 
          agentId, 
          status: 'error', 
          input,
          error: error.message || 'Failed to execute agent'
        }
      }));
    }
  };

  const testAllAgents = async () => {
    for (const agent of aiAgents) {
      await testAgent(agent.id, agent.testPrompt);
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Clock className="w-4 h-4 text-yellow-500 animate-spin" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <Play className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case 'completed': return "bg-green-500/20 text-green-400 border-green-500/30";
      case 'error': return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Authentication Required</h1>
          <p className="text-gray-400 mb-6">Please log in to test AI agents</p>
          <Button onClick={() => window.location.href = '/api/login'}>
            Log In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Test AI" />
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">🧪 Live AI Agent Testing</h1>
          <p className="text-gray-400 mb-6">
            Test every AI agent with real functionality. See autonomous decision-making, content generation, and data analysis in action.
          </p>

          {/* Global Test Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Test Input (applies to all agents)
            </label>
            <Textarea
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder="Enter your test scenario or question..."
              className="bg-gray-900/50 border-white/10 text-white placeholder-gray-400 focus:border-blue-500"
              rows={3}
            />
          </div>
        </div>

        {/* AI Agents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiAgents.map((agent) => {
            const Icon = agent.icon;
            const result = results[agent.id];
            
            return (
              <Card key={agent.id} className="bg-gray-900/50 border-white/10 hover:border-white/20 transition-all flex flex-col">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${agent.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent text-lg">{agent.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getStatusColor(result?.status || 'idle')}>
                          {getStatusIcon(result?.status || 'idle')}
                          <span className="ml-1 capitalize">{result?.status || 'idle'}</span>
                        </Badge>
                        {result?.executionTime && (
                          <span className="text-xs text-gray-500">
                            {result.executionTime}ms
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <CardDescription className="text-gray-300 text-sm">
                    {agent.description}
                  </CardDescription>

                  <div className="flex-1">
                    {/* Input */}
                    {result?.input && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-400 mb-2">Input:</h4>
                        <div className="bg-gray-800/50 p-3 rounded text-xs text-gray-300 border border-gray-700">
                          {result.input}
                        </div>
                      </div>
                    )}

                    {/* Output */}
                    {result?.output && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-400 mb-2">AI Response:</h4>
                        <div className="bg-gray-800/50 p-3 rounded text-xs text-gray-200 border border-gray-700 max-h-48 overflow-y-auto">
                          <pre className="whitespace-pre-wrap font-mono">
                            {typeof result.output === 'object' 
                              ? JSON.stringify(result.output, null, 2)
                              : result.output
                            }
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Error */}
                    {result?.error && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-red-400 mb-2">Error:</h4>
                        <div className="bg-red-900/20 p-3 rounded text-xs text-red-300 border border-red-700">
                          {result.error}
                        </div>
                      </div>
                    )}

                    {/* Default prompt preview */}
                    {!result && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-400 mb-2">Test Prompt:</h4>
                        <div className="bg-gray-800/30 p-3 rounded text-xs text-gray-400 border border-gray-700">
                          {agent.testPrompt}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Test Button at Bottom */}
                  <Button
                    onClick={() => testAgent(agent.id, agent.testPrompt)}
                    disabled={result?.status === 'running'}
                    className={`w-full ${result?.status === 'running' 
                      ? 'bg-yellow-600 cursor-not-allowed opacity-75' 
                      : 'bg-blue-600 hover:bg-blue-700'} text-white transition-all`}
                  >
                    {result?.status === 'running' ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Test
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Real-time Results Summary */}
        <div className="mt-8 bg-gray-900/30 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🔥 What This Platform Actually Does</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-blue-400 mb-2">✨ Real Autonomous AI</h4>
              <ul className="space-y-1 text-gray-300">
                <li>• Makes actual business decisions with confidence scores</li>
                <li>• Generates production-ready content and copy</li>
                <li>• Analyzes data and provides actionable insights</li>
                <li>• Coordinates complex multi-step workflows</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-green-400 mb-2">🚀 Enterprise Features</h4>
              <ul className="space-y-1 text-gray-300">
                <li>• Drag-and-drop workflow builder</li>
                <li>• Real-time execution monitoring</li>
                <li>• Multi-AI provider integration (OpenAI, Anthropic, Gemini)</li>
                <li>• Production-ready API endpoints</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Test All Agents Button at Bottom */}
        <div className="mt-8 text-center">
          <Button 
            onClick={testAllAgents}
            disabled={Object.values(results).some(r => r?.status === 'running')}
            size="lg"
            className={`${Object.values(results).some(r => r?.status === 'running') 
              ? 'bg-yellow-600 cursor-not-allowed opacity-75' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white transition-all px-8 py-3`}
          >
            {Object.values(results).some(r => r?.status === 'running') ? (
              <>
                <Clock className="w-5 h-5 mr-2 animate-spin" />
                Testing Agents...
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Test All Agents
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}