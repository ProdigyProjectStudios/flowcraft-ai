import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Brain, 
  Zap, 
  Database, 
  MessageSquare, 
  Globe, 
  Sparkles,
  Bot,
  Workflow,
  Search,
  Filter,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AgentNodeType {
  id: string;
  type: 'decision_agent' | 'data_processor' | 'content_generator' | 'api_caller' | 'workflow_orchestrator';
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  gradient: string;
  category: 'intelligent' | 'processing' | 'integration' | 'orchestration';
  isPremium: boolean;
  autonomyLevel: 'supervised' | 'semi_autonomous' | 'fully_autonomous';
}

const agentNodeTypes: AgentNodeType[] = [
  {
    id: 'decision_agent',
    type: 'decision_agent',
    name: 'Decision Agent',
    description: 'Autonomous AI decision-making based on data and criteria',
    icon: Brain,
    gradient: 'from-blue-500 to-purple-600',
    category: 'intelligent',
    isPremium: true,
    autonomyLevel: 'fully_autonomous',
  },
  {
    id: 'data_processor',
    type: 'data_processor',
    name: 'Data Processor',
    description: 'Advanced data analysis with insights and recommendations',
    icon: Database,
    gradient: 'from-emerald-500 to-teal-600',
    category: 'processing',
    isPremium: true,
    autonomyLevel: 'semi_autonomous',
  },
  {
    id: 'content_generator',
    type: 'content_generator',
    name: 'Content Generator',
    description: 'AI-powered content creation with context awareness',
    icon: MessageSquare,
    gradient: 'from-purple-500 to-pink-600',
    category: 'processing',
    isPremium: true,
    autonomyLevel: 'semi_autonomous',
  },
  {
    id: 'api_caller',
    type: 'api_caller',
    name: 'Smart API Caller',
    description: 'Intelligent API integration with error handling and retries',
    icon: Globe,
    gradient: 'from-orange-500 to-red-600',
    category: 'integration',
    isPremium: false,
    autonomyLevel: 'supervised',
  },
  {
    id: 'workflow_orchestrator',
    type: 'workflow_orchestrator',
    name: 'Orchestrator',
    description: 'Manages complex workflows with resource optimization',
    icon: Workflow,
    gradient: 'from-indigo-500 to-blue-600',
    category: 'orchestration',
    isPremium: true,
    autonomyLevel: 'fully_autonomous',
  },
];

const categories = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "intelligent", label: "AI", icon: Brain },
  { id: "processing", label: "Process", icon: Zap },
  { id: "integration", label: "API", icon: Globe },
  { id: "orchestration", label: "Orchestrate", icon: Workflow },
];

interface PremiumNodePaletteProps {
  onNodeDrag?: (nodeType: string, event: React.DragEvent) => void;
}

export default function PremiumNodePalette({ onNodeDrag }: PremiumNodePaletteProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [upgradeExpanded, setUpgradeExpanded] = useState(false);

  const filteredNodes = agentNodeTypes.filter((node) => {
    const matchesSearch = node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         node.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || node.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDragStart = (nodeType: AgentNodeType, event: React.DragEvent) => {
    event.dataTransfer.setData("nodeType", JSON.stringify(nodeType));
    if (onNodeDrag) {
      onNodeDrag(nodeType.type, event);
    }
  };

  const autonomyColor = (level: string) => {
    if (level === 'fully_autonomous') return 'text-cyan-400 bg-cyan-400/10';
    if (level === 'semi_autonomous') return 'text-purple-400 bg-purple-400/10';
    return 'text-gray-400 bg-gray-400/10';
  };

  return (
    <div className="h-full flex flex-col bg-[#0D0D12] border-r border-white/8 overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-3 border-b border-white/8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white text-sm">AI Agents</span>
          </div>
          <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30 text-xs">
            {agentNodeTypes.length} available
          </Badge>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
          <Input
            placeholder="Search agents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-8 text-xs bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-0"
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-1 flex-wrap">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  active 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3 h-3" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Drag hint */}
      <div className="flex-shrink-0 px-4 py-2 border-b border-white/5">
        <p className="text-xs text-gray-500">Drag agents onto the canvas to build your workflow</p>
      </div>

      {/* Agent list */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        <AnimatePresence>
          {filteredNodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                draggable
                onDragStart={(e: React.DragEvent) => handleDragStart(node, e)}
                className="group relative rounded-xl border border-white/8 bg-white/4 hover:bg-white/8 hover:border-white/15 cursor-grab active:cursor-grabbing transition-all duration-200 overflow-hidden"
              >
                {/* Gradient accent line */}
                <div className={`absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b ${node.gradient} opacity-70`} />

                <div className="p-3 pl-4">
                  <div className="flex items-start gap-2.5">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br ${node.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <h4 className="font-semibold text-white text-xs leading-tight truncate">{node.name}</h4>
                        {node.isPremium && (
                          <Badge className="bg-yellow-400/10 text-yellow-400 border-yellow-400/20 text-[10px] px-1 py-0 flex-shrink-0">
                            PRO
                          </Badge>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2 mb-1.5">
                        {node.description}
                      </p>
                      <span className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded-md ${autonomyColor(node.autonomyLevel)}`}>
                        {node.autonomyLevel.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredNodes.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            <Filter className="w-7 h-7 mx-auto mb-2 opacity-40" />
            <p className="text-xs">No agents match your search</p>
          </div>
        )}
      </div>

      {/* Upgrade section - collapsible */}
      <div className="flex-shrink-0 border-t border-white/8">
        <button
          onClick={() => setUpgradeExpanded(!upgradeExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Unlock Premium Agents</span>
          </div>
          {upgradeExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
        <AnimatePresence>
          {upgradeExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4">
                <p className="text-xs text-gray-400 mb-3">
                  Access advanced AI agents with full autonomy and enterprise-grade features.
                </p>
                <Button size="sm" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xs h-8">
                  Upgrade to Pro
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
