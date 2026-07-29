import { Brain } from "lucide-react";

export default function CleanHeader() {
  return (
    <div className="relative z-40 bg-black/90 backdrop-blur-lg border-b border-white/10">
      <div className="px-4 py-3 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <Brain className="w-6 h-6 text-blue-400" />
          <span className="text-lg font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            FlowCraft AI
          </span>
        </div>
      </div>
    </div>
  );
}