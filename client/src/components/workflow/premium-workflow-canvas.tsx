import { useCallback, useRef } from "react";
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  Panel,
} from "reactflow";
import "reactflow/dist/style.css";
import { motion } from "framer-motion";
import { 
  Brain, 
  Database, 
  MessageSquare, 
  Globe, 
  Workflow,
  Sparkles,
  Zap,
  Play,
  Pause,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const AgentNodeComponent = ({ data }: { data: any }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'decision_agent': return Brain;
      case 'data_processor': return Database;
      case 'content_generator': return MessageSquare;
      case 'api_caller': return Globe;
      case 'workflow_orchestrator': return Workflow;
      default: return Sparkles;
    }
  };

  const getGradient = (type: string) => {
    switch (type) {
      case 'decision_agent': return 'from-blue-600 to-purple-700';
      case 'data_processor': return 'from-emerald-600 to-teal-700';
      case 'content_generator': return 'from-purple-600 to-pink-700';
      case 'api_caller': return 'from-orange-600 to-red-700';
      case 'workflow_orchestrator': return 'from-indigo-600 to-blue-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const Icon = getIcon(data.type);
  const gradient = getGradient(data.type);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
    >
      <div className={`
        relative min-w-[190px] rounded-xl border border-white/15
        bg-gradient-to-br ${gradient} text-white shadow-xl
        hover:shadow-2xl hover:scale-[1.02] transition-all duration-200
        cursor-pointer
      `}>
        {/* Handle indicators */}
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white/30 border-2 border-white/60 rounded-full" />
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white/30 border-2 border-white/60 rounded-full" />

        <div className="p-3.5">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm leading-tight truncate">{data.label}</h4>
              <Badge className="mt-0.5 bg-white/15 text-white/80 border-white/20 text-[10px] px-1.5 py-0">
                {data.autonomyLevel?.replace(/_/g, ' ') || 'autonomous'}
              </Badge>
            </div>
            <div className="flex flex-col gap-0.5 flex-shrink-0">
              <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
              <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse delay-100" />
              <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse delay-200" />
            </div>
          </div>

          {data.description && (
            <p className="text-[11px] text-white/70 leading-relaxed line-clamp-2 mb-2">
              {data.description}
            </p>
          )}

          <div className="flex items-center justify-between text-[10px] text-white/60 pt-2 border-t border-white/15">
            <span>Status: Active</span>
            <div className="flex items-center gap-1">
              <Zap className="w-2.5 h-2.5" />
              <span>Ready</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const nodeTypes = {
  agentNode: AgentNodeComponent,
};

interface PremiumWorkflowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: (nodes: Node[]) => void;
  onEdgesChange: (edges: Edge[]) => void;
  onExecute?: () => void;
  onSave?: () => void;
  isExecuting?: boolean;
  isSaving?: boolean;
}

export default function PremiumWorkflowCanvas({
  nodes: initialNodes,
  edges: initialEdges,
  onNodesChange,
  onEdgesChange,
  onExecute,
  onSave,
  isExecuting = false,
  isSaving = false,
}: PremiumWorkflowCanvasProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChangeHandler] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChangeHandler] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection | Edge) => {
      const newEdge = addEdge({
        ...params,
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#8B5CF6', strokeWidth: 2 },
      }, edges);
      setEdges(newEdge);
      onEdgesChange(newEdge);
    },
    [edges, setEdges, onEdgesChange]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const nodeData = event.dataTransfer.getData('nodeType');
      if (!nodeData || !reactFlowBounds) return;

      const parsedData = JSON.parse(nodeData);
      const position = {
        x: event.clientX - reactFlowBounds.left - 95,
        y: event.clientY - reactFlowBounds.top - 50,
      };

      const newNode: Node = {
        id: `${parsedData.type}_${Date.now()}`,
        type: 'agentNode',
        position,
        data: {
          label: parsedData.name,
          type: parsedData.type,
          description: parsedData.description,
          autonomyLevel: parsedData.autonomyLevel,
          ...parsedData.config,
        },
      };

      const updatedNodes = [...nodes, newNode];
      setNodes(updatedNodes);
      onNodesChange(updatedNodes);
    },
    [nodes, setNodes, onNodesChange]
  );

  const handleNodesChange = useCallback((changes: any) => {
    onNodesChangeHandler(changes);
    onNodesChange(nodes);
  }, [nodes, onNodesChange, onNodesChangeHandler]);

  const handleEdgesChange = useCallback((changes: any) => {
    onEdgesChangeHandler(changes);
    onEdgesChange(edges);
  }, [edges, onEdgesChange, onEdgesChangeHandler]);

  return (
    <div className="relative h-full w-full bg-[#080810]" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={1.8}
        className="bg-transparent"
        style={{ background: 'transparent' }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="rgba(255,255,255,0.07)"
        />

        <Controls
          className="!bg-[#0D0D18] !border-white/10 !rounded-xl !shadow-xl !overflow-hidden"
          style={{ bottom: 24, left: 24 }}
        />

        <MiniMap
          className="!bg-[#0D0D18] !border-white/10 !rounded-xl !shadow-xl"
          nodeColor="#8B5CF6"
          maskColor="rgba(0,0,0,0.6)"
          style={{ bottom: 24, right: 24 }}
        />

        {/* Stats panel — bottom center, never cut off */}
        <Panel position="bottom-center" style={{ bottom: 24, marginBottom: 0 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 bg-[#0D0D18]/90 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 shadow-xl"
          >
            <div className="flex items-center gap-1.5 text-xs text-gray-300">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="font-medium text-white">{nodes.length}</span>
              <span className="text-gray-500">agents</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1.5 text-xs text-gray-300">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
              <span className="font-medium text-white">{edges.length}</span>
              <span className="text-gray-500">connections</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1.5 text-xs">
              <Button
                size="sm"
                onClick={onSave}
                disabled={isSaving}
                className="h-7 px-3 text-xs bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-3 h-3 mr-1" />
                {isSaving ? 'Saving...' : 'Save'}
              </Button>
              <Button
                size="sm"
                onClick={onExecute}
                disabled={isExecuting || nodes.length === 0}
                className="h-7 px-3 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {isExecuting ? (
                  <><Pause className="w-3 h-3 mr-1" />Running...</>
                ) : (
                  <><Play className="w-3 h-3 mr-1" />Execute</>
                )}
              </Button>
            </div>
          </motion.div>
        </Panel>

        {/* Empty state */}
        {nodes.length === 0 && (
          <Panel position="center" className="pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-center bg-[#0D0D18]/80 backdrop-blur-md border border-white/10 p-10 rounded-2xl shadow-2xl max-w-sm"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Start Building Your AI Workflow
              </h3>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Drag agents from the left panel onto this canvas to create powerful automation workflows
              </p>
              <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/20">
                Premium AI Agents Available
              </Badge>
            </motion.div>
          </Panel>
        )}
      </ReactFlow>
    </div>
  );
}
