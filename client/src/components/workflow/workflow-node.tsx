import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";

interface WorkflowNodeData {
  label: string;
  nodeType: string;
  config?: any;
}

function WorkflowNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  const getNodeIcon = (nodeType: string) => {
    switch (nodeType) {
      case "start":
        return "▶️";
      case "end":
        return "⏹️";
      case "ai-text-processor":
        return "🤖";
      case "ai-sentiment-analyzer":
        return "😊";
      case "ai-summarizer":
        return "📝";
      case "ai-content-generator":
        return "✨";
      case "text-filter":
        return "🔍";
      case "data-transformer":
        return "⚡";
      case "condition":
        return "❓";
      default:
        return "📄";
    }
  };

  const getNodeColor = (nodeType: string) => {
    switch (nodeType) {
      case "start":
        return "border-accent bg-accent/10";
      case "end":
        return "border-red-500 bg-red-50";
      case "ai-text-processor":
      case "ai-sentiment-analyzer":
      case "ai-summarizer":
      case "ai-content-generator":
        return "border-primary bg-primary/10";
      case "text-filter":
      case "data-transformer":
      case "condition":
        return "border-secondary bg-secondary/10";
      default:
        return "border-neutral-300 bg-neutral-50";
    }
  };

  const hasInputs = data.nodeType !== "start";
  const hasOutputs = data.nodeType !== "end";

  return (
    <div
      className={`workflow-node min-w-[150px] ${getNodeColor(data.nodeType)} ${
        selected ? "ring-2 ring-primary/50" : ""
      }`}
    >
      {/* Input Handle */}
      {hasInputs && (
        <Handle
          type="target"
          position={Position.Left}
          className="workflow-node-handle target !bg-neutral-400"
        />
      )}

      {/* Node Content */}
      <div className="flex items-center space-x-2">
        <div className="text-lg">{getNodeIcon(data.nodeType)}</div>
        <div className="flex-1">
          <div className="font-medium text-sm text-neutral-800">{data.label}</div>
          {data.config && Object.keys(data.config).length > 0 && (
            <div className="text-xs text-neutral-500 mt-1">
              {data.nodeType === "ai-text-processor" && data.config.model && (
                <span>Model: {data.config.model}</span>
              )}
              {data.nodeType === "ai-summarizer" && data.config.maxWords && (
                <span>Max: {data.config.maxWords} words</span>
              )}
              {data.nodeType === "text-filter" && data.config.criteria && (
                <span>
                  Filter: {data.config.criteria.minLength}-{data.config.criteria.maxLength} chars
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Output Handle */}
      {hasOutputs && (
        <Handle
          type="source"
          position={Position.Right}
          className="workflow-node-handle source !bg-neutral-400"
        />
      )}
    </div>
  );
}

export default memo(WorkflowNode);
