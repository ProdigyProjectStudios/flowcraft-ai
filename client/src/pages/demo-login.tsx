import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  Brain, 
  Crown, 
  Zap, 
  Star, 
  Building,
  Users,
  ArrowRight,
  Loader2,
  CheckCircle,
  Sparkles
} from "lucide-react";

const demoTiers = [
  {
    id: 'free',
    name: 'Free',
    icon: Users,
    color: 'bg-gray-600 hover:bg-gray-500',
    borderColor: 'border-gray-500',
    description: 'Perfect for individuals',
    price: '$0/month',
    credits: 100,
    features: ['7 AI Agent Types', '50 Executions/month', 'Basic Analytics', 'Email Support'],
    highlight: 'Try Free'
  },
  {
    id: 'starter',
    name: 'Starter',
    icon: Star,
    color: 'bg-blue-600 hover:bg-blue-500',
    borderColor: 'border-blue-500',
    description: 'Perfect for individuals',
    price: '$29/month',
    credits: 500,
    features: ['7 AI Agent Types', '100 Executions/month', 'Basic Analytics', 'Email Support'],
    highlight: 'Most Popular'
  },
  {
    id: 'professional',
    name: 'Professional',
    icon: Crown,
    color: 'bg-purple-600 hover:bg-purple-500',
    borderColor: 'border-purple-500',
    description: 'For growing businesses',
    price: '$99/month',
    credits: 2450,
    features: ['7 AI Agent Types', '1,000 Executions/month', 'Advanced Analytics', 'Priority Support', 'Team Collaboration'],
    highlight: 'Best Value',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building,
    color: 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500',
    borderColor: 'border-orange-500',
    description: 'For large organizations',
    price: '$299/month',
    credits: 10000,
    features: ['7 AI Agent Types', 'Unlimited Executions', '24/7 Phone Support', 'Custom Development', 'SLA Guarantee'],
    highlight: 'Enterprise'
  }
];

export default function DemoLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: async (tier: string) => {
      const response = await apiRequest('POST', `/api/auth/demo-login/${tier}`, {});
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: `Welcome to FlowCraft AI!`,
        description: `Logged in as ${data.planTier} user with ${data.apiCredits} credits`,
      });
      
      // Redirect to dashboard
      setTimeout(() => {
        setLocation('/dashboard');
      }, 500);
    },
    onError: (error) => {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleTierLogin = (tierId: string) => {
    setSelectedTier(tierId);
    loginMutation.mutate(tierId);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-blue-500/[0.06] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-purple-500/[0.05] rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto p-6">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight">
              FlowCraft AI
            </span>
          </div>
          
          <h1 className="text-lg font-semibold text-white mb-1">
            Choose Your Experience
          </h1>
          <p className="text-gray-500 text-xs max-w-md mx-auto">
            Select a tier to explore with realistic features and limitations
          </p>
        </motion.div>

        {/* Compact Tier Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {demoTiers.map((tier, index) => {
            const TierIcon = tier.icon;
            const isSelected = selectedTier === tier.id;
            const isLoading = loginMutation.isPending && isSelected;
            
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative"
              >
                {tier.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-purple-600 text-white border-0 text-xs">
                      {tier.highlight}
                    </Badge>
                  </div>
                )}
                
                <Card 
                  className={`transition-all cursor-pointer border ${
                    isSelected 
                      ? `${tier.borderColor} bg-gray-800/50`
                      : 'border-white/10 bg-gray-900/50 hover:bg-gray-800/50 hover:border-white/20'
                  } ${isLoading ? 'animate-pulse' : ''}`}
                  onClick={() => !loginMutation.isPending && handleTierLogin(tier.id)}
                >
                  <CardHeader className="text-center pb-3 pt-4">
                    <div className={`w-10 h-10 ${tier.color} rounded-lg flex items-center justify-center mx-auto mb-2 transition-all`}>
                      <TierIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-white text-lg">{tier.name}</CardTitle>
                    <div className="text-lg font-bold text-white">{tier.price}</div>
                    <div className="text-yellow-400 font-semibold text-sm">{tier.credits} Credits</div>
                  </CardHeader>
                  
                  <CardContent className="pt-0 pb-4">
                    <div className="space-y-1 mb-3">
                      {tier.features.slice(0, 3).map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                          <span className="text-xs text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      disabled={loginMutation.isPending}
                      className={`w-full ${tier.color} text-white border-0 transition-all h-8 text-sm ${
                        isLoading ? 'cursor-not-allowed' : ''
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        <>
                          Start {tier.name}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Features Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-blue-900/20 border-blue-500/30">
            <CardContent className="text-center p-4">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm">Demo Features</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 text-xs mb-3">
                <div className="text-gray-300">
                  <span className="text-white font-medium">Real AI Agents</span> • OpenAI, Claude, Gemini
                </div>
                <div className="text-gray-300">
                  <span className="text-white font-medium">Instant Switching</span> • Test all tiers freely
                </div>
                <div className="text-gray-300">
                  <span className="text-white font-medium">Realistic Limits</span> • Actual usage restrictions
                </div>
              </div>
              
              <p className="text-blue-300 text-xs">
                No credit card required • Full feature access • Switch tiers anytime
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Compact Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-4"
        >
          <div className="space-x-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setLocation('/')}
              className="border-white/20 text-white hover:bg-white/10"
            >
              Back to Home
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setLocation('/test')}
              className="border-white/20 text-white hover:bg-white/10"
            >
              Test AI Agents
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}