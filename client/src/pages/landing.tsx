import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

import { Sparkles, Zap, Brain, Globe, Shield, Star, ArrowRight, Check, LogIn, Clock, AlertTriangle, RefreshCw, MousePointerClick, Link2, Play, Headphones, PenTool, BarChart3, Building2 } from "lucide-react";
import { WavyBackground } from "@/components/ui/wavy-background";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

const scrollReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Landing() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleLaunchApp = () => {
    if (isAuthenticated) {
      setLocation('/dashboard');
    } else {
      setLocation('/login');
    }
  };

  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for individuals",
      features: [
        "5 AI Agents",
        "100 Executions/month",
        "Basic Analytics",
        "Email Support"
      ],
      popular: false,
      cta: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "For growing businesses",
      features: [
        "25 AI Agents",
        "1,000 Executions/month",
        "Advanced Analytics",
        "Priority Support",
        "Team Collaboration"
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
        "24/7 Phone Support",
        "Custom Development",
        "SLA Guarantee"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];
  
  return (
    <div className="min-h-screen relative bg-black">
      {/* Premium Navigation */}
      <div className="relative z-50 bg-black/90 border-b border-white/[0.06]" style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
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
              
            {/* Centered Navigation Links */}
            <div className="hidden md:flex flex-1 items-center justify-center gap-1">
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/features")}
                className="h-9 px-3.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150"
              >
                Features
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/pricing")}
                className="h-9 px-3.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150"
              >
                Pricing
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/demo")}
                className="h-9 px-3.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150"
              >
                Demo
              </Button>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-2.5 ml-auto">
              <Button 
                variant="ghost"
                onClick={() => setLocation("/login")}
                className="h-9 px-3.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-150"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <Button 
                onClick={handleLaunchApp}
                className="h-9 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white text-sm px-5 rounded-md transition-all duration-150 font-semibold"
              >
                Launch App
              </Button>
            </div>
              
            {/* Mobile */}
            <div className="md:hidden flex items-center gap-1.5 ml-auto">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setLocation("/login")}
                className="text-neutral-400 hover:text-white text-xs h-7 px-2"
              >
                Sign In
              </Button>
              <Button 
                size="sm"
                onClick={handleLaunchApp}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs h-7 px-3"
              >
                Launch
              </Button>
            </div>
          </div>
        </header>
      </div>

      {/* Hero Section with Optimized Wavy Background */}
      <WavyBackground
        containerClassName="relative min-h-[calc(100vh-48px)]"
        className="w-full"
        colors={["#6366f1", "#a855f7", "#06b6d4"]}
        waveWidth={60}
        backgroundFill="#0A0A0E"
        blur={4}
        speed="slow"
        waveOpacity={0.25}
      >
        <div className="relative max-w-6xl mx-auto mobile-padding px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <motion.div 
            className="mobile-text-center text-center"
            initial="initial"
            animate="animate"
            variants={{
              animate: { transition: { staggerChildren: 0.08 } }
            }}
          >
            <motion.div 
              className="mb-4"
              variants={fadeIn}
              transition={{ duration: 0.4 }}
            >
              <Badge className="bg-white/[0.04] text-white border border-white/[0.08] px-3 py-1 text-xs font-medium">
                <Sparkles className="w-3 h-3 mr-1.5 text-blue-400" />
                Agentic AI Platform
              </Badge>
            </motion.div>

            <motion.h1 
              className="heading-xl mb-6 md:mb-8 leading-tight text-center"
              variants={fadeIn}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="block font-black tracking-tight"
                    style={{
                      background: 'linear-gradient(135deg, #00ffff 0%, #a855f7 50%, #6366f1 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}>
                Automate Your Workflow
              </span>
              <span className="inline-flex items-center justify-center gap-2 md:gap-4 mt-2">
                <span className="font-black tracking-tight"
                      style={{
                        background: 'linear-gradient(135deg, #a855f7 0%, #00ffff 50%, #22c55e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}>
                  with AI
                </span>
                <Zap className="w-8 h-8 md:w-16 md:h-16 text-cyan-400" />
              </span>
            </motion.h1>

            <motion.p 
              className="text-base md:text-lg text-neutral-400 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed mobile-padding"
              variants={fadeIn}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              Create <span className="font-medium text-neutral-200">intelligent, self-executing</span> AI agents that make decisions, 
              process data, and automate business processes. No coding required.
            </motion.p>

            <motion.div 
              className="flex flex-col md:flex-row gap-3 justify-center items-center mb-6 md:mb-8 mobile-full-width"
              variants={fadeIn}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Button 
                onClick={handleLaunchApp}
                className="h-10 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-sm px-6 w-full md:w-auto transition-all duration-150 font-semibold"
                data-testid="button-launch-dashboard"
              >
                <Brain className="w-4 h-4 mr-2" />
                Launch Dashboard
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setLocation("/demo")}
                className="h-10 text-sm px-5 border-white/[0.1] hover:border-white/20 text-white w-full md:w-auto transition-colors duration-150"
                data-testid="button-watch-demo"
              >
                <Globe className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-xs text-neutral-500 mobile-padding"
              variants={fadeIn}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-blue-400/60" />
                <span>Enterprise security</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-purple-400/60" />
                <span>10x faster automation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Brain className="w-3 h-3 text-blue-400/60" />
                <span>GPT-4 Powered</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </WavyBackground>

      <main className="relative max-w-5xl mx-auto mobile-padding px-4 sm:px-6 lg:px-8">

        {/* Pain Section */}
        <motion.div
          className="mt-12 md:mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-10">
            <Badge className="bg-red-500/10 text-red-400 border border-red-500/20 px-3.5 py-1.5 text-sm font-medium mb-5">
              <AlertTriangle className="w-3.5 h-3.5 mr-2" />
              The Problem
            </Badge>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Your team is drowning in manual work
            </h2>
            <p className="text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
              Every day, businesses lose hours to repetitive tasks that should be automated — but building automation has always required engineers.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-red-500/[0.03] border border-red-500/[0.08] h-full">
                <Clock className="w-6 h-6 text-red-400/70 mb-4" />
                <h3 className="text-base font-medium text-white mb-2">Hours lost daily</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Teams spend 3-5 hours per day on data entry, report generation, and manual follow-ups that add zero strategic value.
                </p>
              </div>
            </motion.div>
            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-red-500/[0.03] border border-red-500/[0.08] h-full">
                <AlertTriangle className="w-6 h-6 text-red-400/70 mb-4" />
                <h3 className="text-base font-medium text-white mb-2">Errors compound</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Manual processes are fragile. One missed step in a 12-step workflow creates downstream failures that take even longer to fix.
                </p>
              </div>
            </motion.div>
            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-red-500/[0.03] border border-red-500/[0.08] h-full">
                <RefreshCw className="w-6 h-6 text-red-400/70 mb-4" />
                <h3 className="text-base font-medium text-white mb-2">Scaling is impossible</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Hiring more people to handle more volume doesn't work. The process itself needs to be rethought — with AI at the core.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* How It Works - 3 Steps */}
        <motion.div
          className="mt-16 md:mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-10">
            <Badge className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3.5 py-1.5 text-sm font-medium mb-5">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              How It Works
            </Badge>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              From idea to automation in 3 steps
            </h2>
            <p className="text-base text-neutral-400 max-w-lg mx-auto leading-relaxed">
              No code, no engineers, no month-long projects. Build production-ready AI workflows in minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="relative p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center h-full">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                  <MousePointerClick className="w-6 h-6 text-blue-400" />
                </div>
                <div className="absolute top-5 left-5 w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-400">1</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Design your workflow</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Drag AI agents onto the canvas. Choose from decision-makers, data processors, content generators, and API connectors.
                </p>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="relative p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center h-full">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                  <Link2 className="w-6 h-6 text-purple-400" />
                </div>
                <div className="absolute top-5 left-5 w-7 h-7 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-purple-400">2</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Connect the pipeline</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Wire agents together so output from one feeds into the next. Build branching logic, loops, and conditional paths.
                </p>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="relative p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center h-full">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                  <Play className="w-6 h-6 text-green-400" />
                </div>
                <div className="absolute top-5 left-5 w-7 h-7 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-green-400">3</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Execute with real AI</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Hit run and watch your agents process in real-time using GPT-4, Claude, and Gemini. Results stored and tracked automatically.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={handleLaunchApp}
              className="h-9 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-sm px-6"
            >
              Try It Now — Free
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="mt-16 md:mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Built for serious automation
            </h2>
            <p className="text-base text-neutral-400 max-w-lg mx-auto leading-relaxed">
              Everything you need to build, deploy, and scale intelligent workflows.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
            <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/20 transition-colors duration-200 h-full" data-testid="card-feature-builder">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-white mb-2">Drag & Drop Builder</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Visually design workflows with an intuitive interface. No coding required.
              </p>
            </div>
          </motion.div>

          <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
            <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-purple-500/20 transition-colors duration-200 h-full" data-testid="card-feature-ai">
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                <Star className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-base font-medium text-white mb-2">AI-Powered</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Integrate with GPT-4, Claude, and Gemini for processing, analysis, and generation.
              </p>
            </div>
          </motion.div>

          <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
            <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-green-500/20 transition-colors duration-200 h-full" data-testid="card-feature-enterprise">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-base font-medium text-white mb-2">Enterprise Ready</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Scale from personal to enterprise automation with security and monitoring.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Use Cases */}
        <motion.div
          className="mt-16 md:mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-10">
            <Badge className="bg-green-500/10 text-green-400 border border-green-500/20 px-3.5 py-1.5 text-sm font-medium mb-5">
              <Building2 className="w-3.5 h-3.5 mr-2" />
              Use Cases
            </Badge>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Real workflows, real results
            </h2>
            <p className="text-base text-neutral-400 max-w-lg mx-auto leading-relaxed">
              See how teams across industries use FlowCraft AI to eliminate manual work and scale operations.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-200 h-full">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">Customer Support Triage</h3>
                    <p className="text-sm text-gray-500">SaaS / E-commerce</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  AI reads incoming tickets, classifies urgency, drafts responses, and routes to the right team — reducing first-response time from 4 hours to under 5 minutes.
                </p>
                <div className="flex items-center gap-5 text-sm text-gray-500">
                  <span className="text-green-400 font-medium">92% faster response</span>
                  <span>4 agents</span>
                  <span>~2 min to build</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-200 h-full">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <PenTool className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">Content Marketing Pipeline</h3>
                    <p className="text-sm text-gray-500">Marketing / Agencies</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Generate blog outlines, draft full articles, optimize for SEO, and schedule across channels — a full content pipeline running on autopilot.
                </p>
                <div className="flex items-center gap-5 text-sm text-gray-500">
                  <span className="text-green-400 font-medium">10x content output</span>
                  <span>5 agents</span>
                  <span>~3 min to build</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-200 h-full">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">Data Analysis & Reporting</h3>
                    <p className="text-sm text-gray-500">Finance / Operations</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Pull data from multiple sources, clean and normalize it, run analysis, and generate executive summaries — delivered to Slack every morning.
                </p>
                <div className="flex items-center gap-5 text-sm text-gray-500">
                  <span className="text-green-400 font-medium">3 hrs saved daily</span>
                  <span>6 agents</span>
                  <span>~5 min to build</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ duration: 0.35 }}>
              <div className="p-7 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-200 h-full">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">Lead Qualification & Outreach</h3>
                    <p className="text-sm text-gray-500">Sales / B2B</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Score inbound leads based on fit criteria, enrich with company data, personalize outreach emails, and sync qualified leads to your CRM automatically.
                </p>
                <div className="flex items-center gap-5 text-sm text-gray-500">
                  <span className="text-green-400 font-medium">3x conversion rate</span>
                  <span>4 agents</span>
                  <span>~4 min to build</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Pricing Section */}
        <motion.div 
          className="mt-16 md:mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-base text-neutral-400 max-w-lg mx-auto leading-relaxed">
              Flexible plans with a 14-day free trial. Scale as you grow.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {plans.map((plan) => (
              <div 
                key={plan.name} 
                className={`relative p-7 rounded-xl bg-white/[0.03] border transition-colors duration-200 ${
                  plan.popular ? 'border-blue-500/30' : 'border-white/[0.06] hover:border-white/[0.12]'
                }`}
                data-testid={`card-pricing-${plan.name.toLowerCase()}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 px-3 py-1 text-xs">
                      Popular
                    </Badge>
                  </div>
                )}
                
                <div className="text-center mb-5">
                  <h3 className="text-base font-medium text-white mb-1.5">{plan.name}</h3>
                  <div className="mb-1.5">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-sm text-gray-500">{plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-500">{plan.description}</p>
                </div>
                
                <ul className="space-y-2.5 mb-5">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-400">
                      <Check className="w-4 h-4 text-blue-400/60 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full h-10 text-sm ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white' 
                      : 'border-white/[0.1] text-white hover:bg-white/[0.05]'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => setLocation(isAuthenticated ? "/dashboard" : "/login")}
                  data-testid={`button-${plan.name.toLowerCase()}-cta`}
                >
                  {isAuthenticated ? "Go to Dashboard" : plan.cta}
                </Button>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-10 md:mt-14 mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollReveal}
          transition={{ duration: 0.4 }}
        >
          <div className="p-8 md:p-12 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              Ready to Build Your First Workflow?
            </h2>
            <p className="text-base text-gray-400 mb-6 max-w-md mx-auto">
              Join thousands of users automating with FlowCraft AI.
            </p>
            <Button 
              onClick={() => setLocation(isAuthenticated ? "/dashboard" : "/login")}
              className="h-9 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-sm px-5"
              data-testid="button-cta-start"
            >
              {isAuthenticated ? "Go to Dashboard" : "Start Building Now"}
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/[0.06] mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  <Brain className="w-[18px] h-[18px] text-blue-400" />
                </div>
                <span className="text-[15px] font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  FlowCraft AI
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                AI-powered workflow automation for modern teams. Build, connect, and execute intelligent agents.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-4">Product</h4>
              <ul className="space-y-2.5">
                <li><button onClick={() => setLocation("/features")} className="text-sm text-gray-500 hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => setLocation("/pricing")} className="text-sm text-gray-500 hover:text-white transition-colors">Pricing</button></li>
                <li><button onClick={() => setLocation("/demo")} className="text-sm text-gray-500 hover:text-white transition-colors">Live Demo</button></li>
                <li><button onClick={() => setLocation("/templates")} className="text-sm text-gray-500 hover:text-white transition-colors">Templates</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-4">Resources</h4>
              <ul className="space-y-2.5">
                <li><span className="text-sm text-gray-500">Documentation</span></li>
                <li><span className="text-sm text-gray-500">API Reference</span></li>
                <li><span className="text-sm text-gray-500">Changelog</span></li>
                <li><span className="text-sm text-gray-500">Status</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-4">Company</h4>
              <ul className="space-y-2.5">
                <li><span className="text-sm text-gray-500">About</span></li>
                <li><span className="text-sm text-gray-500">Blog</span></li>
                <li><span className="text-sm text-gray-500">Careers</span></li>
                <li><span className="text-sm text-gray-500">Contact</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} FlowCraft AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-sm text-gray-600 hover:text-gray-400 transition-colors cursor-pointer">Privacy</span>
              <span className="text-sm text-gray-600 hover:text-gray-400 transition-colors cursor-pointer">Terms</span>
              <span className="text-sm text-gray-600 hover:text-gray-400 transition-colors cursor-pointer">Security</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
