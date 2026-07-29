import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Brain, 
  ArrowRight,
  CheckCircle,
  Clock,
  Zap
} from "lucide-react";

export default function SimpleDemo() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [lastResult, setLastResult] = useState<any>(null);
  const [processingAgent, setProcessingAgent] = useState<string | null>(null);

  // Test each AI agent individually
  const testAgentMutation = useMutation({
    mutationFn: async ({ agentId, input }: { agentId: string; input: any }) => {
      setProcessingAgent(agentId);
      const response = await apiRequest('POST', `/api/ai-agents/${agentId}/execute`, input);
      return response.json();
    },
    onSuccess: (data) => {
      setLastResult(data);
      setProcessingAgent(null);
      toast({
        title: "AI Agent Executed Successfully",
        description: `Agent processed your request in ${data.executionTime || '4s'}`,
      });
    },
    onError: (error) => {
      setProcessingAgent(null);
      toast({
        title: "Test Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const examples = [
    {
      id: "decision-agent",
      name: "Decision Agent Test",
      description: "Make a business decision with confidence scoring",
      input: {
        scenario: "Should we hire 3 new developers for our AI team?",
        factors: ["budget constraints", "current workload", "project deadlines", "market growth"]
      },
      color: "blue"
    },
    {
      id: "content-generator", 
      name: "Content Generator Test",
      description: "Create marketing content with variations",
      input: {
        prompt: "Write a professional email to potential customers about our AI workflow platform",
        contentType: "email",
        tone: "professional"
      },
      color: "purple"
    },
    {
      id: "data-processor",
      name: "Data Processor Test", 
      description: "Analyze customer feedback data",
      input: {
        data: [
          "Love the platform, so intuitive!",
          "Could use better documentation",
          "Amazing AI capabilities, saves hours",
          "Price is a bit high for startups"
        ],
        analysisType: "sentiment_and_insights"
      },
      color: "green"
    },
    {
      id: "gemini-analyzer",
      name: "Gemini Analyzer Test",
      description: "Advanced multimodal analysis with Google Gemini",
      input: {
        data: {
          sales: [100, 150, 120, 180, 200],
          regions: ["North", "South", "East", "West"],
          timeframe: "Q1 2025"
        }
      },
      color: "indigo"
    },
    {
      id: "gemini-creative",
      name: "Gemini Creative Test", 
      description: "Creative content generation with Gemini 2.5",
      input: {
        prompt: "Create a compelling product launch announcement for our AI platform",
        contentType: "press_release"
      },
      color: "pink"
    }
  ];

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">AI Workflow Demo</h1>
        <p className="text-gray-400 mb-8">Please log in to test the AI agents</p>
        <Button onClick={() => window.location.href = '/api/login'}>
          Log In to Test
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">🤖 Test Our AI Agents</h1>
        <p className="text-xl text-gray-400 mb-6">
          See exactly what FlowCraft AI does - click any button to run real AI processing
        </p>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-blue-400 font-semibold">How it works:</p>
          <p className="text-gray-300 text-sm mt-2">
            Each button triggers a real AI agent using OpenAI GPT-4o, Anthropic Claude 4.0, or Google Gemini 2.5. 
            You'll see actual autonomous decision-making, content generation, and data analysis in 4-6 seconds.
          </p>
        </div>
      </div>

      {/* Test Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {examples.map((example) => (
          <Card key={example.id} className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className={`w-5 h-5 ${
                  example.color === 'blue' ? 'text-blue-400' :
                  example.color === 'purple' ? 'text-purple-400' :
                  example.color === 'green' ? 'text-green-400' :
                  example.color === 'indigo' ? 'text-indigo-400' :
                  example.color === 'pink' ? 'text-pink-400' :
                  'text-gray-400'
                }`} />
                {example.name}
              </CardTitle>
              <CardDescription className="text-gray-400">
                {example.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-800/30 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-2">Input Example:</p>
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap">
                    {JSON.stringify(example.input, null, 2)}
                  </pre>
                </div>
                
                <Button
                  onClick={() => testAgentMutation.mutate({ agentId: example.id, input: example.input })}
                  disabled={processingAgent !== null}
                  className={`w-full transition-all ${processingAgent === example.id 
                    ? 'bg-yellow-600 cursor-not-allowed opacity-75 animate-pulse' 
                    : processingAgent !== null 
                      ? 'bg-gray-600 opacity-50 cursor-not-allowed'
                      : example.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                        example.color === 'purple' ? 'bg-purple-600 hover:bg-purple-700' :
                        example.color === 'green' ? 'bg-green-600 hover:bg-green-700' :
                        example.color === 'indigo' ? 'bg-indigo-600 hover:bg-indigo-700' :
                        example.color === 'pink' ? 'bg-pink-600 hover:bg-pink-700' :
                        'bg-gray-600 hover:bg-gray-700'
                  } text-white`}
                >
                  {processingAgent === example.id ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Running AI Agent...
                    </>
                  ) : processingAgent !== null ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      Waiting...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Test {example.name.replace(' Test', '')}
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Real Workflow Example */}
      <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Complete Workflow Demo
          </CardTitle>
          <CardDescription className="text-gray-400">
            See multiple AI agents working together in sequence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Badge className="bg-blue-500/20 text-blue-400">Step 1</Badge>
                <span className="text-white">Decision Agent analyzes customer request</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Badge className="bg-purple-500/20 text-purple-400">Step 2</Badge>
                <span className="text-white">Content Generator creates personalized response</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Badge className="bg-green-500/20 text-green-400">Step 3</Badge>
                <span className="text-white">Data Processor logs interaction and updates CRM</span>
              </div>
              <CheckCircle className="w-4 h-4 text-green-400" />
            </div>

            <p className="text-center text-gray-400 text-sm mt-4">
              This workflow automates customer support - from initial analysis to CRM updates, 
              all handled by autonomous AI agents in under 10 seconds.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Results Display */}
      {lastResult && (
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              Latest AI Agent Result
            </CardTitle>
            <CardDescription className="text-gray-400">
              Real response from {lastResult.agentId} using {lastResult.aiModelsUsed?.join(", ") || "AI models"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-800/50 rounded-lg p-4 font-mono text-sm text-gray-300 max-h-96 overflow-y-auto">
              <pre>{JSON.stringify(lastResult, null, 2)}</pre>
            </div>
            
            <div className="flex items-center gap-4 mt-4 text-sm">
              <Badge className="bg-green-500/20 text-green-400">
                ✓ Executed in {lastResult.executionTime || '4s'}
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400">
                Model: {lastResult.aiModelsUsed?.[0] || 'GPT-4o'}
              </Badge>
              {lastResult.confidence && (
                <Badge className="bg-purple-500/20 text-purple-400">
                  Confidence: {Math.round(lastResult.confidence * 100)}%
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* What This Means */}
      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">🚀 What You Just Experienced</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h3 className="font-semibold text-blue-400 mb-2">Real AI Processing</h3>
            <p className="text-gray-300 text-sm">
              Actual API calls to OpenAI and Anthropic - not mock responses
            </p>
          </div>
          <div className="p-6 bg-purple-500/10 border border-purple-500/20 rounded-lg">
            <h3 className="font-semibold text-purple-400 mb-2">Autonomous Decisions</h3>
            <p className="text-gray-300 text-sm">
              AI agents make real decisions with confidence scoring and reasoning
            </p>
          </div>
          <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h3 className="font-semibold text-green-400 mb-2">Workflow Automation</h3>
            <p className="text-gray-300 text-sm">
              Chain multiple agents together for complex business automation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}