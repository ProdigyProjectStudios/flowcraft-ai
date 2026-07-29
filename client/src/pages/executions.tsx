import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, CheckCircle2, XCircle, PlayCircle, Brain, Zap } from "lucide-react";
import { format } from "date-fns";

export default function Executions() {
  const { isAuthenticated, isLoading } = useAuth();

  // Get all workflow executions
  const { data: executions, isLoading: executionsLoading } = useQuery({
    queryKey: ['/api/workflow-executions'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated || isLoading) {
    return null;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      case 'running':
        return <PlayCircle className="w-4 h-4 text-blue-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'running':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const formatOutput = (output: any) => {
    if (!output) return "No output generated";
    if (typeof output === 'string') return output;
    return JSON.stringify(output, null, 2);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Navigation */}
      <div className="border-b border-white/10 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-blue-400" />
              <h1 className="text-xl font-semibold text-white">AI Workflow Executions</h1>
            </div>
            <div className="text-sm text-gray-400">
              View all your AI automation results
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {executionsLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="space-y-6">
            {executions?.length > 0 ? (
              executions.map((execution: any) => (
                <Card key={execution.id} className="bg-gray-900/50 border-white/10 hover:border-blue-500/30 transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-white flex items-center gap-3">
                        {getStatusIcon(execution.status)}
                        <div>
                          <div>Workflow Execution</div>
                          <div className="text-sm text-gray-400 font-normal">
                            ID: {execution.id.substring(0, 8)}...
                          </div>
                        </div>
                      </CardTitle>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className={getStatusColor(execution.status)}>
                          {execution.status}
                        </Badge>
                        <span className="text-sm text-gray-400">
                          {format(new Date(execution.startedAt), 'MMM d, yyyy h:mm a')}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Input */}
                    {execution.input && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                          <Brain className="w-4 h-4 text-blue-400" />
                          Input
                        </h4>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                            {formatOutput(execution.input)}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Output */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-400" />
                        AI Output
                      </h4>
                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                          {formatOutput(execution.output)}
                        </pre>
                      </div>
                    </div>

                    {/* Execution details */}
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-white/5">
                      <span>Started: {format(new Date(execution.startedAt), 'h:mm:ss a')}</span>
                      {execution.completedAt && (
                        <span>Completed: {format(new Date(execution.completedAt), 'h:mm:ss a')}</span>
                      )}
                      {execution.duration && (
                        <span>Duration: {execution.duration}ms</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="bg-gray-900/50 border-white/10">
                <CardContent className="text-center py-12">
                  <Zap className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">No Executions Yet</h3>
                  <p className="text-gray-400 mb-6">
                    Create and run workflows to see your AI automation results here
                  </p>
                  <a 
                    href="/workflow-builder" 
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Brain className="w-4 h-4" />
                    Create Workflow
                  </a>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}