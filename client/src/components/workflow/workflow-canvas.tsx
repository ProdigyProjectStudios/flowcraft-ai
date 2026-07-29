import { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  NodeMouseHandler,
  OnConnect,
} from "reactflow";
import "reactflow/dist/style.css";
import WorkflowNode from "./workflow-node";

const nodeTypes = {
  workflowNode: WorkflowNode,
};

interface WorkflowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: (nodes: Node[]) => void;
  onEdgesChange: (edges: Edge[]) => void;
}

export default function WorkflowCanvas({
  nodes: initialNodes,
  edges: initialEdges,
  onNodesChange,
  onEdgesChange,
}: WorkflowCanvasProps) {
  const [nodes, setNodes, onNodesStateChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesStateChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onConnect: OnConnect = useCallback((params: Connection) => {
    const newEdge = {
      ...params,
      id: `edge-${params.source}-${params.target}`,
      type: "smoothstep",
      animated: true,
    };
    setEdges((eds) => addEdge(newEdge, eds));
  }, [setEdges]);

  const onNodeClick: NodeMouseHandler = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = (event.target as Element)
        .closest(".react-flow")
        ?.getBoundingClientRect();

      if (!reactFlowBounds) return;

      const type = event.dataTransfer.getData("application/reactflow");
      const label = event.dataTransfer.getData("application/label");

      if (!type) return;

      const position = {
        x: event.clientX - reactFlowBounds.left - 100,
        y: event.clientY - reactFlowBounds.top - 50,
      };

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type: "workflowNode",
        position,
        data: {
          label,
          nodeType: type,
          config: getDefaultConfig(type),
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const getDefaultConfig = (type: string) => {
    switch (type) {
      case "ai-text-processor":
        return {
          prompt: "Process this text:",
          model: "gpt-4o",
          maxTokens: 1000,
          temperature: 0.7,
        };
      case "ai-sentiment-analyzer":
        return {};
      case "ai-summarizer":
        return { maxWords: 100 };
      case "ai-content-generator":
        return {
          contentType: "article",
          topic: "general",
          requirements: "",
        };
      case "text-filter":
        return {
          criteria: {
            minLength: 10,
            maxLength: 1000,
          },
        };
      case "data-transformer":
        return {
          type: "uppercase",
        };
      case "condition":
        return {
          condition: "length > 10",
        };
      default:
        return {};
    }
  };

  // Sync with parent component
  const handleNodesChange = useCallback(
    (changes: any) => {
      onNodesStateChange(changes);
      const updatedNodes = nodes.map((node) => {
        const change = changes.find((c: any) => c.id === node.id);
        if (change) {
          return { ...node, ...change };
        }
        return node;
      });
      onNodesChange(updatedNodes);
    },
    [nodes, onNodesChange, onNodesStateChange]
  );

  const handleEdgesChange = useCallback(
    (changes: any) => {
      onEdgesStateChange(changes);
      const updatedEdges = edges.map((edge) => {
        const change = changes.find((c: any) => c.id === edge.id);
        if (change) {
          return { ...edge, ...change };
        }
        return edge;
      });
      onEdgesChange(updatedEdges);
    },
    [edges, onEdgesChange, onEdgesStateChange]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        className="bg-neutral-50"
      >
        <Background color="#94A3B8" gap={20} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            switch (node.data?.nodeType) {
              case "start":
                return "hsl(158, 64%, 52%)"; // accent
              case "end":
                return "hsl(0, 84%, 60%)"; // destructive
              case "ai-text-processor":
              case "ai-sentiment-analyzer":
              case "ai-summarizer":
              case "ai-content-generator":
                return "hsl(220, 83%, 53%)"; // primary
              default:
                return "hsl(262, 83%, 58%)"; // secondary
            }
          }}
          className="bg-white border border-neutral-200 rounded-lg"
        />
      </ReactFlow>

      {/* Node Configuration Panel */}
      {selectedNode && (
        <div className="absolute top-4 right-4 w-80 bg-white border border-neutral-200 rounded-lg shadow-lg p-4 z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Node Configuration</h3>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-neutral-400 hover:text-neutral-600"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Node Type
              </label>
              <p className="text-sm text-neutral-600">{selectedNode.data?.nodeType}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Label
              </label>
              <input
                type="text"
                value={selectedNode.data?.label || ""}
                onChange={(e) => {
                  const updatedNode = {
                    ...selectedNode,
                    data: { ...selectedNode.data, label: e.target.value },
                  };
                  setNodes((nds) =>
                    nds.map((node) =>
                      node.id === selectedNode.id ? updatedNode : node
                    )
                  );
                  setSelectedNode(updatedNode);
                }}
                className="w-full px-3 py-2 border border-neutral-200 rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
