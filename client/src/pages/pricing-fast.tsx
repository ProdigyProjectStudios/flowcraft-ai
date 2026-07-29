import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Star, Zap, Crown } from "lucide-react";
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
        "Custom AI Models",
        "On-premise Deployment",
        "SLA Guarantee",
        "Dedicated Success Manager"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];

  const faqs = [
    {
      question: "What is an AI Agent?",
      answer: "An AI Agent is an autonomous software component that can make decisions, process data, and execute tasks without human intervention. Each agent specializes in specific functions like content generation, data analysis, or workflow orchestration."
    },
    {
      question: "How are workflow executions counted?",
      answer: "A workflow execution is counted each time you run a complete workflow from start to finish. Simple workflows with fewer steps count the same as complex multi-agent workflows."
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer: "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the start of your next billing cycle. We'll prorate any charges accordingly."
    },
    {
      question: "Do you offer custom enterprise solutions?",
      answer: "Absolutely! Our Enterprise plan includes custom AI models, on-premise deployment options, and dedicated support. Contact our sales team to discuss your specific requirements."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! All plans come with a 14-day free trial. No credit card required for the trial period. You'll have full access to all features in your chosen plan."
    }
  ];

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
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 mb-4 px-4 py-2 text-sm font-semibold">
            <Crown className="w-4 h-4 mr-2" />
            Pricing Plans
          </Badge>

          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
              Simple Pricing
            </span>
            <br />
            <span className="text-white">
              Powerful Results
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your business needs. All plans include our core AI automation features,
            with scaling options as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 pt-4">
          {plans.map((plan, index) => (
            <Card key={plan.name} className={`relative h-full transition-all duration-300 ${
              plan.popular 
                ? 'bg-white/10 border-blue-500/50 ring-2 ring-blue-500/20 scale-105' 
                : 'bg-white/5 border-white/20 hover:bg-white/10'
            }`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-3 py-1 text-xs whitespace-nowrap">
                  <Star className="w-3 h-3 mr-1" />
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-white text-xl mb-2">{plan.name}</CardTitle>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-neutral-400 ml-1">{plan.period}</span>
                </div>
                <CardDescription className="text-neutral-300">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-neutral-200">
                      <Check className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                  } border-0`}
                  onClick={() => setLocation("/auth")}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white/5 border border-white/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Frequently Asked Questions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-2">
                <h4 className="text-lg font-semibold text-white">
                  {faq.question}
                </h4>
                <p className="text-neutral-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}