import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Crown, 
  Zap, 
  Star, 
  Building,
  ChevronDown,
  Loader2,
  Users,
  Shield,
  Sparkles
} from "lucide-react";

const tiers = [
  {
    id: 'free',
    name: 'Free',
    icon: Users,
    color: 'bg-gray-600',
    description: 'Basic features for getting started',
    credits: 100,
    features: ['3 Workflows', '5 AI Agents', '50 Executions/month', 'Community Support']
  },
  {
    id: 'starter',
    name: 'Starter',
    icon: Star,
    color: 'bg-blue-600',
    description: 'Perfect for small teams and projects',
    credits: 500,
    features: ['10 Workflows', '15 AI Agents', '250 Executions/month', 'Email Support', 'Analytics']
  },
  {
    id: 'professional',
    name: 'Professional',
    icon: Crown,
    color: 'bg-purple-600',
    description: 'Advanced features for growing businesses',
    credits: 2450,
    features: ['50 Workflows', '100 AI Agents', '1000 Executions/month', 'Priority Support', 'Advanced Analytics']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building,
    color: 'bg-gradient-to-r from-orange-500 to-red-600',
    description: 'Unlimited power for large organizations',
    credits: 10000,
    features: ['Unlimited Workflows', 'Unlimited AI Agents', 'Unlimited Executions', 'Dedicated Support', 'Custom Integrations', 'White Label']
  }
];

export default function TierSwitcher() {
  const { user, refreshAuth } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);

  const switchTierMutation = useMutation({
    mutationFn: async (tier: string) => {
      const response = await apiRequest('POST', `/api/auth/demo-login/${tier}`, {});
      return response.json();
    },
    onSuccess: (data) => {
      // Refresh user data
      refreshAuth();
      // Invalidate all queries to refresh dashboard data
      queryClient.invalidateQueries();
      
      toast({
        title: `Switched to ${data.planTier} Plan`,
        description: `Now logged in as ${data.firstName} User with ${data.apiCredits} credits`,
      });
      setIsOpen(false);
    },
    onError: (error) => {
      toast({
        title: "Switch Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const currentTier = tiers.find(tier => tier.name === user?.planTier) || tiers[2]; // Default to Professional
  const CurrentIcon = currentTier.icon;

  return (
    <div className="relative">
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            className="border-white/15 text-white hover:bg-white/10 h-9 px-3 gap-2 text-sm"
            disabled={switchTierMutation.isPending}
          >
            {switchTierMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <div className={`w-5 h-5 ${currentTier.color} rounded flex items-center justify-center flex-shrink-0`}>
                  <CurrentIcon className="w-3 h-3 text-white" />
                </div>
                <span className="font-medium">{currentTier.name}</span>
                <span className="text-gray-500">·</span>
                <span className="text-gray-400">{user?.apiCredits}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </>
            )}
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent className="w-96 bg-gray-900 border-white/20 max-h-[80vh]" align="end">
          <div className="sticky top-0 bg-gray-900 z-10">
            <DropdownMenuLabel className="text-white flex items-center gap-2 px-4 py-3">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Demo Account Tiers
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/20" />
          </div>
          
          <div className="overflow-y-auto max-h-[60vh] p-3 space-y-3">
            {tiers.map((tier) => {
              const TierIcon = tier.icon;
              const isCurrentTier = tier.name === user?.planTier;
              
              return (
                <div key={tier.id}>
                  <Card 
                    className={`cursor-pointer transition-all border ${
                      isCurrentTier 
                        ? 'border-blue-500 bg-blue-950/30' 
                        : 'border-white/10 bg-gray-800/50 hover:bg-gray-700/50'
                    }`}
                    onClick={() => !isCurrentTier && switchTierMutation.mutate(tier.id)}
                  >
                    <CardHeader className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${tier.color} rounded-lg flex items-center justify-center`}>
                            <TierIcon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-white text-base flex items-center gap-2">
                              {tier.name}
                              <span className="text-yellow-400 font-bold text-sm">{tier.credits}</span>
                            </CardTitle>
                            {isCurrentTier && (
                              <Badge variant="secondary" className="text-xs bg-blue-600 text-white mt-1">
                                Current Plan
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-xs text-gray-400 mt-1">
                        {tier.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-4 pb-4 pt-0">
                      <div className="grid grid-cols-2 gap-2">
                        {tier.features.slice(0, 4).map((feature, index) => (
                          <Badge 
                            key={index} 
                            variant="outline" 
                            className="text-xs border-white/20 text-gray-300 justify-center py-1.5"
                          >
                            {feature}
                          </Badge>
                        ))}
                        {tier.features.length > 4 && (
                          <Badge 
                            variant="outline" 
                            className="text-xs border-white/20 text-blue-400 justify-center py-1.5 col-span-2"
                          >
                            +{tier.features.length - 4} more features
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
          
          <div className="sticky bottom-0 bg-gray-900 border-t border-white/20">
            <div className="p-3">
              <p className="text-xs text-gray-400 text-center">
                Switch between demo tiers to test different feature sets
              </p>
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}