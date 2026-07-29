import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ArrowLeft, Brain, Check, Star, Zap, Crown } from "lucide-react";
import GlassEffect from "@/components/effects/glass-effect";
import MinimalParticles from "@/components/effects/minimal-particles";
import { useLocation } from "wouter";

export default function Pricing() {
  const [, setLocation] = useLocation();

  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for individuals and small teams",
      features: [
        "5 AI Agents",
        "100 Workflow Executions/month",
        "Basic Analytics",
        "Email Support",
        "Template Library Access"
      ],
      popular: false,
      cta: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "25 AI Agents",
        "1,000 Workflow Executions/month",
        "Advanced Analytics",
        "Priority Support",
        "Custom Integrations",
        "Team Collaboration",
        "API Access"
      ],
      popular: true,
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      price: "$299",
      period: "/month",
      description: "For large organizations",
      features: [
        "Unlimited AI Agents",
        "Unlimited Executions",
        "Real-time Analytics",
        "24/7 Phone Support",
        "Custom Development",
        "Advanced Security",
        "SLA Guarantee",
        "On-premise Deployment"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Premium Background */}
      <div className="absolute inset-0 gradient-mesh"></div>
      <MinimalParticles particleCount={25} className="opacity-50" />
      


      {/* Simple Back Button */}
      <div className="relative z-50 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="text-neutral-300 hover:text-white transition-colors p-2"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-6"
          >
            <Badge className="gradient-secondary text-white border-0 mb-4 px-4 py-2 text-sm font-semibold glow-secondary">
              <Crown className="w-4 h-4 mr-2" />
              Simple Pricing
            </Badge>
          </motion.div>

          <motion.h1 
            className="text-4xl md:text-6xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-gradient-primary text-glow">
              Choose Your
            </span>
            <br />
            <span className="text-white">
              AI Power Level
            </span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Start your AI automation journey with our flexible plans. 
            All plans include a 14-day free trial.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 + index * 0.2 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="gradient-secondary text-white border-0 px-4 py-1 text-xs">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <GlassEffect>
                <Card className={`glass-card text-white h-full relative ${
                  plan.popular ? 'border-primary/50 glow-primary' : 'border-white/20'
                }`}>
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-white text-2xl mb-2">{plan.name}</CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-black text-gradient-primary">{plan.price}</span>
                      <span className="text-neutral-300">{plan.period}</span>
                    </div>
                    <CardDescription className="text-neutral-300">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-neutral-300">
                          <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full ${
                        plan.popular 
                          ? 'btn-premium' 
                          : 'border-white/20 text-white hover:bg-white/10'
                      }`}
                      variant={plan.popular ? 'default' : 'outline'}
                      size="lg"
                      onClick={() => window.location.href = "/api/login"}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              </GlassEffect>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <GlassEffect>
              <div className="glass-card border-white/20 p-6 text-left">
                <h3 className="text-white font-semibold mb-2">Can I change plans anytime?</h3>
                <p className="text-neutral-300 text-sm">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
              </div>
            </GlassEffect>
            
            <GlassEffect>
              <div className="glass-card border-white/20 p-6 text-left">
                <h3 className="text-white font-semibold mb-2">What happens after the free trial?</h3>
                <p className="text-neutral-300 text-sm">Your account automatically converts to the plan you selected. Cancel anytime during the trial.</p>
              </div>
            </GlassEffect>
            
            <GlassEffect>
              <div className="glass-card border-white/20 p-6 text-left">
                <h3 className="text-white font-semibold mb-2">Do you offer custom enterprise solutions?</h3>
                <p className="text-neutral-300 text-sm">Yes, we provide custom pricing and features for large organizations. Contact our sales team.</p>
              </div>
            </GlassEffect>
            
            <GlassEffect>
              <div className="glass-card border-white/20 p-6 text-left">
                <h3 className="text-white font-semibold mb-2">Is there a setup fee?</h3>
                <p className="text-neutral-300 text-sm">No setup fees. Start using FlowCraft AI immediately after signing up.</p>
              </div>
            </GlassEffect>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-center"
        >
          <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-base md:text-lg text-neutral-300 mb-8">
              Join thousands of companies already automating with FlowCraft AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => window.location.href = "/api/login"}
                className="btn-premium text-base md:text-lg px-6 md:px-8 py-3"
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Free Trial
              </Button>
              <Button 
                size="lg" 
                onClick={() => setLocation("/demo")}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-3"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}