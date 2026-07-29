import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Brain, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import MobileHamburgerMenu from "./mobile-hamburger-menu";
import TierSwitcher from "@/components/demo/tier-switcher";

interface DashboardNavigationProps {
  currentPage?: string;
}

export default function DashboardNavigation({ currentPage }: DashboardNavigationProps) {
  const [location, setLocation] = useLocation();
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const navigationItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Workflows", path: "/workflows" },
    { label: "Builder", path: "/builder" },
    { label: "Templates", path: "/templates" },
    { label: "Custom Agents", path: "/custom-agents" },
    { label: "Karma", path: "/karma" },
    { label: "Analytics", path: "/analytics" },
    { label: "Test AI", path: "/test" },
    { label: "Demo Tiers", path: "/demo-tiers" },
  ];

  // Update sliding indicator position
  useEffect(() => {
    const activeIndex = navigationItems.findIndex(item => 
      item.label === currentPage || 
      (item.path === location) ||
      (item.path === "/dashboard" && location === "/")
    );
    
    if (activeIndex !== -1 && buttonsRef.current[activeIndex]) {
      const button = buttonsRef.current[activeIndex];
      if (button && navRef.current) {
        const navRect = navRef.current.getBoundingClientRect();
        const buttonRect = button.getBoundingClientRect();
        setIndicatorStyle({
          left: buttonRect.left - navRect.left,
          width: buttonRect.width
        });
      }
    }
  }, [currentPage, location]);

  return (
    <div className="relative z-50 bg-black/95 border-b border-white/[0.06]">
      <header>
        <div className="w-full flex items-center h-12 px-5">
          {/* Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <Brain className="w-[18px] h-[18px] text-blue-400" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-[15px] font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight">
              FlowCraft AI
            </span>
          </div>

          {/* Separator */}
          <div className="hidden md:block w-px h-6 bg-white/10 mx-4"></div>
          
          {/* Desktop Navigation with Sliding Indicator - Centered */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div ref={navRef} className="relative flex items-center gap-0.5">
              {/* Sliding Indicator */}
              <div 
                className="absolute bottom-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 nav-sliding-indicator"
                style={{
                  transform: `translateX(${indicatorStyle.left}px)`,
                  width: `${indicatorStyle.width}px`,
                  transition: 'transform 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94), width 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }}
              />
              
              {navigationItems.map((item, index) => (
                <Button 
                  key={item.path}
                  ref={el => buttonsRef.current[index] = el}
                  variant="ghost" 
                  onClick={() => setLocation(item.path)}
                  className={`relative h-9 px-3.5 text-sm font-medium transition-colors duration-150 ${
                    currentPage === item.label || location === item.path
                      ? "text-blue-400" 
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 ml-auto">
            <TierSwitcher />
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              className="h-9 w-9 text-neutral-400 hover:text-white hover:bg-white/10"
              title="Back to Home"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden ml-auto">
            <MobileHamburgerMenu />
          </div>
        </div>
      </header>
    </div>
  );
}