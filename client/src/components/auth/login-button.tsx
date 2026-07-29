import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogIn, User } from "lucide-react";
import { useLocation } from "wouter";

interface LoginButtonProps {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export function LoginButton({ variant = "default", size = "default", className = "" }: LoginButtonProps) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <Button variant={variant} size={size} className={className} disabled>
        Loading...
      </Button>
    );
  }

  if (isAuthenticated && user) {
    return (
      <Button 
        variant={variant} 
        size={size} 
        className={className}
        onClick={() => setLocation("/")}
      >
        <User className="w-4 h-4 mr-2" />
        Dashboard
      </Button>
    );
  }

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={className}
      onClick={() => window.location.href = "/api/login"}
    >
      <LogIn className="w-4 h-4 mr-2" />
      Sign In
    </Button>
  );
}