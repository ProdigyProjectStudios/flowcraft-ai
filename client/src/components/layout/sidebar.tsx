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
  Users,
  LogOut,
  User,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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

export default function Sidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => {
    if (path === "/dashboard" && location === "/") return true;
    return location === path;
  };

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-black/90 backdrop-blur-xl border-r border-white/10 z-40">
      {/* Logo Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Brain className="w-8 h-8 text-primary" />
          <div>
            <h1 className="font-bold text-xl text-white">FlowCraft AI</h1>
            <p className="text-xs text-neutral-400">Workflow Automation</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="p-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link key={item.path} href={item.path}>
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
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </a>
            </Link>
          );
        })}
      </nav>

      {/* User Profile Section */}
      {user && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-3 text-neutral-300 hover:bg-white/5 hover:text-white h-auto p-3"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.profileImageUrl || undefined} />
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {user.firstName?.[0]?.toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-medium">{user.firstName || 'User'}</p>
                  <p className="text-xs text-neutral-400">{user.planTier || 'Free'} Plan</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Users className="mr-2 h-4 w-4" />
                <span>Team</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-red-500">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}