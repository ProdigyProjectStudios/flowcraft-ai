import { useLocation } from "wouter";
import { Link } from "wouter";
import { 
  Home, 
  Workflow, 
  Brain, 
  LayoutTemplate, 
  Trophy, 
  BarChart3, 
  PlayCircle, 
  TestTube,
  Sparkles,
  Bot,
  X,
  LogOut,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { label: "Dashboard", path: "/dashboard", icon: Home },
  { label: "Workflows", path: "/workflows", icon: Workflow },
  { label: "Builder", path: "/workflow-builder", icon: Brain },
  { label: "Templates", path: "/templates", icon: LayoutTemplate },
  { label: "Custom Agents", path: "/custom-agents", icon: Bot },
  { label: "Karma", path: "/karma", icon: Trophy },
  { label: "Analytics", path: "/analytics", icon: BarChart3 },
  { label: "Executions", path: "/executions", icon: PlayCircle },
  { label: "Test AI", path: "/test", icon: TestTube },
  { label: "Demo Tiers", path: "/demo-tiers", icon: Sparkles },
];

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => {
    if (path === "/dashboard" && location === "/") return true;
    return location === path;
  };

  const handleNavClick = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-72 bg-black/95 backdrop-blur-xl 
        border-r border-white/10 z-50 md:hidden
        transform transition-transform duration-200 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary" />
            <div>
              <h1 className="font-bold text-xl text-white">FlowCraft AI</h1>
              <p className="text-xs text-neutral-400">Workflow Automation</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link key={item.path} href={item.path} onClick={handleNavClick}>
                <a
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-150 ease-out
                    ${active 
                      ? 'bg-primary/20 text-primary border-l-4 border-primary' 
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </a>
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{user.firstName || 'User'}</p>
                  <p className="text-xs text-neutral-400">{user.planTier || 'Free'} Plan</p>
                </div>
              </div>
              <Button
                onClick={logout}
                variant="ghost"
                className="w-full justify-start gap-3 text-red-400 hover:bg-red-900/20 hover:text-red-300"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}