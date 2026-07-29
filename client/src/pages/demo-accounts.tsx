import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { User, Crown, Building, Zap, Brain, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function DemoAccounts() {
  const [, setLocation] = useLocation();

  const demoAccounts = [
    {
      tier: "Starter",
      name: "Sarah Chen",
      role: "Freelancer",
      description: "Individual creative professional",
      features: ["5 AI Agents", "100 Executions/month", "Basic Analytics"],
      icon: User,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      onClick: () => {
        // Set demo user data in localStorage
        localStorage.setItem('demoUser', JSON.stringify({
          id: 'demo-starter',
          name: 'Sarah Chen',
          email: 'sarah@example.com',
          tier: 'Starter',
          credits: 100,
          agentsUsed: 3,
          maxAgents: 5
        }));
        setLocation('/dashboard');
      }
    },
    {
      tier: "Professional",
      name: "Marcus Rodriguez",
      role: "Marketing Manager", 
      description: "Growing business team lead",
      features: ["25 AI Agents", "1,000 Executions/month", "Advanced Analytics", "Team Collaboration"],
      icon: Crown,
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
      popular: true,
      onClick: () => {
        localStorage.setItem('demoUser', JSON.stringify({
          id: 'demo-professional',
          name: 'Marcus Rodriguez',
          email: 'marcus@company.com',
          tier: 'Professional',
          credits: 1000,
          agentsUsed: 18,
          maxAgents: 25
        }));
        setLocation('/dashboard');
      }
    },
    {
      tier: "Enterprise",
      name: "Dr. Jennifer Kim",
      role: "VP of Operations",
      description: "Large organization executive",
      features: ["Unlimited AI Agents", "Unlimited Executions", "24/7 Support", "Custom Development"],
      icon: Building,
      color: "text-orange-400", 
      bgColor: "bg-orange-500/20",
      onClick: () => {
        localStorage.setItem('demoUser', JSON.stringify({
          id: 'demo-enterprise',
          name: 'Dr. Jennifer Kim',
          email: 'jennifer@enterprise.com',
          tier: 'Enterprise',
          credits: 999999,
          agentsUsed: 150,
          maxAgents: -1 // unlimited
        }));
        setLocation('/dashboard');
      }
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/20 rounded-full blur-lg"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Brain className="w-8 h-8 text-primary" />
              <span className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                FlowCraft AI
              </span>
            </div>
            <Badge className="gradient-secondary text-white border-0 px-4 py-2 text-sm font-semibold">
              <Zap className="w-4 h-4 mr-2" />
              Demo Accounts
            </Badge>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Try Different <span className="text-gradient-primary">User Experiences</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-neutral-300 max-w-3xl mx-auto"
          >
            Experience FlowCraft AI from different user perspectives. Each demo account shows how the platform works for different business needs.
          </motion.p>
        </div>

        {/* Demo Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {demoAccounts.map((account, index) => {
            const IconComponent = account.icon;
            return (
              <motion.div
                key={account.tier}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                className="relative"
              >
                {account.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="gradient-secondary text-white border-0 px-4 py-1 text-xs">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <Card className="bg-black/40 backdrop-blur-lg border-white/20 text-white h-full hover:border-white/40 transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 ${account.bgColor} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                      <IconComponent className={`w-8 h-8 ${account.color}`} />
                    </div>
                    
                    <CardTitle className="text-white text-2xl mb-2">{account.tier}</CardTitle>
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-gradient-primary">{account.name}</h3>
                      <p className="text-sm text-neutral-400">{account.role}</p>
                    </div>
                    <CardDescription className="text-neutral-300 mt-2">
                      {account.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <ul className="space-y-2">
                      {account.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-neutral-300 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={account.onClick}
                      className={`w-full ${
                        account.popular 
                          ? 'btn-premium' 
                          : 'border-white/20 text-white hover:bg-white/10'
                      }`}
                      variant={account.popular ? 'default' : 'outline'}
                    >
                      <ArrowRight className="w-4 h-4 mr-2" />
                      Try {account.tier} Dashboard
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Back to Landing */}
        <div className="text-center">
          <Button 
            variant="ghost"
            onClick={() => setLocation('/')}
            className="text-neutral-400 hover:text-white"
          >
            ← Back to Landing Page
          </Button>
        </div>
      </div>
    </div>
  );
}