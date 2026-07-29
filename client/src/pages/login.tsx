import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, LogIn, Zap, Shield, Star } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Simple Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-900/50 to-black"></div>
      
      {/* Simple Back Button */}
      <div className="relative z-50 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="text-neutral-300 hover:text-white transition-colors duration-200 p-2"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 mb-4 px-4 py-2 text-sm font-semibold">
              <Brain className="w-4 h-4 mr-2" />
              FlowCraft AI
            </Badge>

            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome Back
            </h2>
            <p className="text-neutral-300 mb-8">
              Sign in to continue building your AI workflows
            </p>
          </div>

          <Card className="bg-white/5 border-white/20 text-white">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-white text-xl">Sign In</CardTitle>
              <CardDescription className="text-neutral-300">
                Use your Replit account to access FlowCraft AI
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 py-3"
                onClick={() => window.location.href = "/api/login"}
              >
                <LogIn className="w-5 h-5 mr-2" />
                Continue with Replit
              </Button>

              <div className="text-center text-sm text-neutral-400 pt-4 border-t border-white/10">
                <p>By signing in, you agree to our Terms of Service</p>
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <div className="grid grid-cols-1 gap-4 mt-8">
            <div className="flex items-center space-x-3 text-sm text-neutral-300">
              <Zap className="w-5 h-5 text-yellow-500 flex-shrink-0" />
              <span>Get 1,000 free AI credits to start building</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-neutral-300">
              <Shield className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span>Enterprise-grade security and privacy</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-neutral-300">
              <Star className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>Access to premium AI models and templates</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}