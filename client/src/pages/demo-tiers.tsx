import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import { 
  Crown, 
  Zap, 
  Star, 
  Building,
  Users,
  Shield,
  CheckCircle,
  XCircle,
  Loader2,
  ArrowRight,
  Sparkles
} from "lucide-react";

const tiers = [
  {
    id: 'free',
    name: 'Free',
    icon: Users,
    color: 'bg-gray-600',
    description: 'Perfect for individuals getting started',
    price: '$0/month',
    credits: 100,
    features: {
      maxWorkflows: 3,
      maxAgents: 5,
      maxExecutionsPerMonth: 50,
      supportLevel: 'Community',
      advancedAnalytics: false,
      priorityExecution: false,
      customIntegrations: false,
      whiteLabel: false
    },
    highlights: ['3 Workflows', '5 AI Agents', '50 Executions/month', 'Community Support']
  },
  {
    id: 'starter',
    name: 'Starter',
    icon: Star,
    color: 'bg-blue-600',
    description: 'Great for small teams and projects',
    price: '$29/month',
    credits: 500,
    features: {
      maxWorkflows: 10,
      maxAgents: 15,
      maxExecutionsPerMonth: 250,
      supportLevel: 'Email',
      advancedAnalytics: true,
      priorityExecution: false,
      customIntegrations: false,
      whiteLabel: false
    },
    highlights: ['10 Workflows', '15 AI Agents', '250 Executions/month', 'Email Support', 'Advanced Analytics']
  },
  {
    id: 'professional',
    name: 'Professional',
    icon: Crown,
    color: 'bg-purple-600',
    description: 'Advanced features for growing businesses',
    price: '$99/month',
    credits: 2450,
    popular: true,
    features: {
      maxWorkflows: 50,
      maxAgents: 100,
      maxExecutionsPerMonth: 1000,
      supportLevel: 'Priority',
      advancedAnalytics: true,
      priorityExecution: true,
      customIntegrations: false,
      whiteLabel: false
    },
    highlights: ['50 Workflows', '100 AI Agents', '1000 Executions/month', 'Priority Support', 'Priority Execution']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building,
    color: 'bg-gradient-to-r from-orange-500 to-red-600',
    description: 'Unlimited power for large organizations',
    price: 'Custom',
    credits: 10000,
    features: {
      maxWorkflows: -1,
      maxAgents: -1,
      maxExecutionsPerMonth: -1,
      supportLevel: 'Dedicated',
      advancedAnalytics: true,
      priorityExecution: true,
      customIntegrations: true,
      whiteLabel: true
    },
    highlights: ['Unlimited Everything', 'Dedicated Support', 'Custom Integrations', 'White Label', 'SLA Guarantee']
  }
];

export default function DemoTiers() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [switchingTo, setSwitchingTo] = useState<string | null>(null);

  const switchTierMutation = useMutation({
    mutationFn: async (tier: string) => {
      setSwitchingTo(tier);
      const response = await apiRequest('POST', `/api/auth/demo-login/${tier}`, {});
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries();
      toast({
        title: `Switched to ${data.planTier} Plan`,
        description: `Now logged in as ${data.firstName} User with ${data.apiCredits} credits`,
      });
      setSwitchingTo(null);
      
      // Auto-refresh the page to show new user data
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    },
    onError: (error) => {
      toast({
        title: "Switch Failed",
        description: error.message,
        variant: "destructive",
      });
      setSwitchingTo(null);
    },
  });

  const currentTier = tiers.find(tier => tier.name === user?.planTier) || tiers[2];

  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === -1) return 0; // Unlimited
    return Math.min((used / limit) * 100, 100);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Demo Tiers" />
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Demo Account Tiers
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Switch between different subscription tiers to test features and limitations. 
            Experience how each plan affects your workflow capabilities.
          </p>
        </div>

        {/* Current Tier Status */}
        <Card className="bg-gray-900/50 border-white/10 mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 ${currentTier.color} rounded-lg flex items-center justify-center`}>
                  <currentTier.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl">Current Plan: {user?.planTier}</CardTitle>
                  <CardDescription className="text-gray-400">
                    {user?.firstName} {user?.lastName} • {user?.email}
                  </CardDescription>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400">{user?.apiCredits}</div>
                <div className="text-sm text-gray-400">API Credits</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {user?.features && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">Workflows Used</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      8 / {user.features.maxWorkflows === -1 ? '∞' : user.features.maxWorkflows}
                    </span>
                    {user.features.maxWorkflows !== -1 && (
                      <Progress 
                        value={getUsagePercentage(8, user.features.maxWorkflows)} 
                        className="flex-1"
                      />
                    )}
                  </div>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">AI Agents Used</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      12 / {user.features.maxAgents === -1 ? '∞' : user.features.maxAgents}
                    </span>
                    {user.features.maxAgents !== -1 && (
                      <Progress 
                        value={getUsagePercentage(12, user.features.maxAgents)} 
                        className="flex-1"
                      />
                    )}
                  </div>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-1">Monthly Executions</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      156 / {user.features.maxExecutionsPerMonth === -1 ? '∞' : user.features.maxExecutionsPerMonth}
                    </span>
                    {user.features.maxExecutionsPerMonth !== -1 && (
                      <Progress 
                        value={getUsagePercentage(156, user.features.maxExecutionsPerMonth)} 
                        className="flex-1"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tier Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => {
            const TierIcon = tier.icon;
            const isCurrentTier = tier.name === user?.planTier;
            const isSwitching = switchingTo === tier.id;
            
            return (
              <Card 
                key={tier.id} 
                className={`relative transition-all border ${
                  isCurrentTier 
                    ? 'border-blue-500 bg-blue-950/30 ring-2 ring-blue-500/20' 
                    : 'border-white/10 bg-gray-900/50 hover:bg-gray-800/50'
                } ${tier.popular ? 'ring-2 ring-purple-500/30' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-600 text-white">Most Popular</Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${tier.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <TierIcon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-white text-xl">{tier.name}</CardTitle>
                  <div className="text-2xl font-bold text-white">{tier.price}</div>
                  <CardDescription className="text-gray-400">
                    {tier.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-400">{tier.credits}</div>
                    <div className="text-sm text-gray-400">API Credits</div>
                  </div>
                  
                  <div className="space-y-2">
                    {tier.highlights.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Advanced Analytics</span>
                      {tier.features.advancedAnalytics ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Priority Execution</span>
                      {tier.features.priorityExecution ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                    
                    {tier.features.customIntegrations && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Custom Integrations</span>
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      </div>
                    )}
                    
                    {tier.features.whiteLabel && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">White Label</span>
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      </div>
                    )}
                  </div>
                  
                  <Button
                    onClick={() => switchTierMutation.mutate(tier.id)}
                    disabled={isCurrentTier || isSwitching}
                    className={`w-full ${
                      isCurrentTier 
                        ? 'bg-green-600 text-white cursor-default' 
                        : isSwitching
                          ? 'bg-yellow-600 cursor-not-allowed'
                          : `${tier.color} hover:opacity-90 text-white`
                    }`}
                  >
                    {isCurrentTier ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Current Plan
                      </>
                    ) : isSwitching ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Switching...
                      </>
                    ) : (
                      <>
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Switch to {tier.name}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Demo Notice */}
        <Card className="bg-blue-900/20 border-blue-500/30 mt-8">
          <CardContent className="text-center p-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span className="text-blue-400 font-medium">Demo Mode</span>
            </div>
            <p className="text-gray-300">
              This is a demonstration of tier switching functionality. In production, tier changes would require payment processing and account verification.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}