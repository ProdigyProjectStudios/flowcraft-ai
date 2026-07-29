import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Workflow, LayoutTemplate, BarChart3, Play } from "lucide-react";

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: Workflow, label: "Workflows", path: "/workflows" },
    { icon: LayoutTemplate, label: "Templates", path: "/templates" },
    { icon: BarChart3, label: "Analytics", path: "/analytics" },
    { icon: Play, label: "Test AI", path: "/test" },
  ];



  const isActive = (path: string) => {
    if (path === "/") return location === "/" || location === "/dashboard";
    return location.startsWith(path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-t border-white/10">
      <div className="flex items-center justify-around max-w-md mx-auto py-2">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Button
              key={item.path}
              variant="ghost"
              size="sm"
              onClick={() => setLocation(item.path)}
              className={`flex flex-col items-center gap-1 p-2 h-auto min-w-0 ${
                active 
                  ? "text-blue-400 bg-blue-400/10" 
                  : "text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-xs truncate">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}