import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, CheckCircle2, XCircle, PlayCircle, Brain, Zap } from "lucide-react";
import { format } from "date-fns";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";

interface WorkflowExecution {
  id: string;
  workflowId: string;
  status: string;
  input?: any;
  output?: any;
  startedAt: string;
  completedAt?: string;
  duration?: number;
}

export default function WorkflowExecutions() {
  const { isAuthenticated, isLoading } = useAuth();

  // Get all workflow executions for the user
  const { data: executions = [], isLoading: executionsLoading } = useQuery<WorkflowExecution[]>({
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

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">Workflow Executions</h1>
          <p className="text-gray-400">View all your AI workflow execution results and outputs</p>
        </div>

        {executionsLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-sm text-gray-400 mb-4">
              Found {executions.length} executions
            </div>
            {executions.length > 0 ? (
              executions.map((execution) => (
                <Card key={execution.id} className="bg-gray-900/50 border-white/10">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
                        {getStatusIcon(execution.status)}
                        Workflow Execution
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
                    {/* Input Section */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">Input:</h4>
                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                          {typeof execution.input === 'object' 
                            ? JSON.stringify(execution.input, null, 2) 
                            : execution.input}
                        </pre>
                      </div>
                    </div>

                    {/* Output Section */}
                    {execution.output && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-2">AI Output:</h4>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <pre className="text-sm text-green-300 whitespace-pre-wrap">
                            {typeof execution.output === 'object' 
                              ? JSON.stringify(execution.output, null, 2) 
                              : execution.output}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Error Section */}
                    {execution.error && (
                      <div>
                        <h4 className="text-sm font-medium text-red-300 mb-2">Error:</h4>
                        <div className="bg-red-900/20 rounded-lg p-3 border border-red-500/30">
                          <pre className="text-sm text-red-300 whitespace-pre-wrap">
                            {execution.error}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Execution Details */}
                    <div className="flex items-center gap-6 text-sm text-gray-400 pt-2 border-t border-white/10">
                      {execution.executionTime && (
                        <span>Duration: {Math.round(execution.executionTime / 1000)}s</span>
                      )}
                      {execution.creditsUsed && (
                        <span>Credits Used: {execution.creditsUsed}</span>
                      )}
                      <span>ID: {execution.id.substring(0, 8)}...</span>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="bg-gray-900/50 border-white/10">
                <CardContent className="flex flex-col items-center justify-center h-64">
                  <PlayCircle className="w-12 h-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">No Executions Yet</h3>
                  <p className="text-gray-400 text-center">
                    Run some workflows in the Builder to see execution results here
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
      
      <MobileHamburgerMenu />
    </div>
  );
}