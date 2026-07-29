import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { TopNavigation } from "@/components/layout/top-navigation";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard-new";
import WorkflowBuilder from "@/pages/workflow-builder-new";
import Workflows from "@/pages/workflows-new";
import Templates from "@/pages/templates";
import Analytics from "@/pages/analytics-new";
import WorkflowExecutions from "@/pages/workflow-executions";
import TestAI from "@/pages/test-ai";
import CustomAgents from "@/pages/custom-agents";
import Karma from "@/pages/karma";
import Demo from "@/pages/demo";
import SimpleDemo from "@/pages/simple-demo";
import Tutorial from "@/pages/tutorial";
import WavyDemo from "@/pages/wavy-demo";
import Features from "@/pages/features-fast";
import Pricing from "@/pages/pricing-fast";
import Login from "@/pages/login";
import Auth from "@/pages/auth";
import WorkingTest from "@/pages/working-test";
import DemoAccounts from "@/pages/demo-accounts";
import SimpleLogin from "@/pages/simple-login";
import SimpleDashboard from "@/pages/simple-dashboard";
import InstantDashboard from "@/pages/instant-dashboard";
import DemoTiers from "@/pages/demo-tiers";
import DemoLogin from "@/pages/demo-login";
import FlippaAnalytics from "@/pages/flippa-analytics";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Main route - always show landing page */}
      <Route path="/" component={Landing} />
      
      {/* Dashboard route - ALWAYS show dashboard */}
      <Route path="/dashboard" component={SimpleDashboard} />
      
      {/* Public routes */}
      <Route path="/landing" component={Landing} />
      <Route path="/demo" component={Demo} />
      <Route path="/wavy-demo" component={WavyDemo} />
      <Route path="/features" component={Features} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/login" component={DemoLogin} />
      <Route path="/simple-login" component={SimpleLogin} />
      <Route path="/auth" component={Auth} />
      <Route path="/demo-accounts" component={DemoAccounts} />
      <Route path="/demo-tiers" component={DemoTiers} />
      <Route path="/test" component={TestAI} />
      <Route path="/instant" component={InstantDashboard} />
      
      {/* App routes - always accessible */}
      <Route path="/workflows" component={Workflows} />
      <Route path="/builder" component={WorkflowBuilder} />
      <Route path="/workflow-builder/:id?" component={WorkflowBuilder} />
      <Route path="/templates" component={Templates} />
      <Route path="/custom-agents" component={CustomAgents} />
      <Route path="/karma" component={Karma} />
      <Route path="/analytics" component={FlippaAnalytics} />
      <Route path="/old-analytics" component={Analytics} />
      
      {/* Direct dashboard access - bypass auth issues */}
      <Route path="/direct-dashboard" component={SimpleDashboard} />
      <Route path="/direct" component={SimpleDashboard} />
      <Route path="/executions" component={WorkflowExecutions} />
      <Route path="/results" component={WorkflowExecutions} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-black" style={{ transform: 'translateZ(0)' }}>
      <main style={{ transform: 'translateZ(0)' }}>
        <Router />
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
