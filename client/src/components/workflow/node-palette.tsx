import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nodeCategories = [
  {
    title: "Triggers",
    nodes: [
      {
        type: "start",
        label: "Start",
        icon: "▶️",
        description: "Workflow entry point",
        color: "bg-accent",
      },
    ],
  },
  {
    title: "AI Processing",
    nodes: [
      {
        type: "ai-text-processor",
        label: "AI Text Processor",
        icon: "🤖",
        description: "Process text with AI models",
        color: "bg-primary",
      },
      {
        type: "ai-sentiment-analyzer",
        label: "Sentiment Analyzer",
        icon: "😊",
        description: "Analyze text sentiment",
        color: "bg-primary",
      },
      {
        type: "ai-summarizer",
        label: "Text Summarizer",
        icon: "📝",
        description: "Summarize long text",
        color: "bg-primary",
      },
      {
        type: "ai-content-generator",
        label: "Content Generator",
        icon: "✨",
        description: "Generate content with AI",
        color: "bg-primary",
      },
    ],
  },
  {
    title: "Data Processing",
    nodes: [
      {
        type: "text-filter",
        label: "Text Filter",
        icon: "🔍",
        description: "Filter and validate text",
        color: "bg-secondary",
      },
      {
        type: "data-transformer",
        label: "Data Transformer",
        icon: "⚡",
        description: "Transform data format",
        color: "bg-secondary",
      },
      {
        type: "condition",
        label: "Condition",
        icon: "❓",
        description: "Conditional logic",
        color: "bg-secondary",
      },
    ],
  },
  {
    title: "Output",
    nodes: [
      {
        type: "end",
        label: "End",
        icon: "⏹️",
        description: "Workflow exit point",
        color: "bg-red-500",
      },
    ],
  },
];

export default function NodePalette() {
  const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.setData("application/label", label);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="h-full overflow-y-auto scrollbar-thin">
      <div className="p-4 border-b border-neutral-200">
        <h2 className="text-lg font-semibold text-neutral-800">Components</h2>
        <p className="text-sm text-neutral-500">Drag to add to workflow</p>
      </div>

      <div className="p-4 space-y-6">
        {nodeCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-sm font-medium text-neutral-700 mb-3">
              {category.title}
            </h3>
            <div className="space-y-2">
              {category.nodes.map((node) => (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type, node.label)}
                  className="flex items-center space-x-3 p-3 border border-neutral-200 rounded-lg cursor-move hover:shadow-md transition-shadow bg-white"
                >
                  <div className={`w-8 h-8 ${node.color} rounded-lg flex items-center justify-center text-white text-sm font-medium`}>
                    {node.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-800">
                      {node.label}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {node.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Instructions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-sm">How to Use</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-neutral-600 space-y-2">
            <p>1. Drag components from this palette to the canvas</p>
            <p>2. Connect nodes by dragging from output to input handles</p>
            <p>3. Click on nodes to configure their settings</p>
            <p>4. Save your workflow to test and execute</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
