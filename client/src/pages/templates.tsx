import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "@/components/effects/scroll-reveal";
import { 
  Search,
  Play,
  Copy,
  Clock,
  Users,
  Star,
  Brain,
  MessageSquare,
  BarChart,
  Zap,
  FileText,
  Filter
} from "lucide-react";
import type { WorkflowTemplate } from "@shared/schema";
import { flippaTemplates, templateCategories, platformMetrics } from "@/data/flippa-templates";

export default function Templates() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Use Flippa templates for demo (impressive showcase data)
  const templates = flippaTemplates;
  const templatesLoading = false;

  // Use template mutation
  const useTemplateMutation = useMutation({
    mutationFn: async (templateId: string) => {
      return await apiRequest("POST", `/api/templates/${templateId}/use`, {});
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflows"] });
      toast({
        title: "Workflow Created",
        description: "Template has been added to your workflows.",
      });
      setLocation(`/workflow-builder/demo-${Date.now()}`);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Failed to Use Template",
        description: "Could not create workflow from template. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Define template categories with icons and dynamic counts
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "all") return templates.length;
    return templates.filter((t: any) => t.category === categoryId).length;
  };

  const categories = [
    { id: "all", name: "All Templates", icon: Brain, count: getCategoryCount("all") },
    ...templateCategories.map(cat => ({
      id: cat.id,
      name: cat.name,
      icon: MessageSquare, // We'll use dynamic icons later
      count: getCategoryCount(cat.id)
    }))
  ];

  // Filter templates
  const filteredTemplates = templates.filter((template: any) => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags?.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTemplateIcon = (category: string) => {
    switch (category) {
      case "content": return "✍️";
      case "analysis": return "📊";
      case "translation": return "🌐";
      case "automation": return "⚡";
      case "ai": return "🤖";
      default: return "📄";
    }
  };

  const getDifficultyColor = (complexity: string) => {
    switch (complexity?.toLowerCase()) {
      case "easy": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "advanced": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const displayTemplates = filteredTemplates;

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Templates" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
            Workflow Templates
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Start with pre-built AI workflow templates to automate your business processes
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-900/50 border-white/10 text-white placeholder-gray-400 focus:border-blue-500"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;
              
              return (
                <Button
                  key={category.id}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0"
                      : "bg-gray-900/50 border-white/10 text-gray-300 hover:bg-gray-800/50 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                  <Badge variant="secondary" className="bg-gray-700 text-gray-300 text-xs">
                    {category.count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Templates Grid */}
        {templatesLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <ScrollRevealContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTemplates.map((template) => (
              <ScrollRevealItem key={template.id}>
                <Card className="bg-gray-900/50 border-white/10 hover:border-white/20 transition-all group h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold">
                        {template.name.charAt(0)}
                      </div>
                      <div>
                        <CardTitle className="text-white text-lg group-hover:text-blue-400 transition-colors">
                          {template.name}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getDifficultyColor(template.complexity)}>
                            {template.complexity}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Clock className="w-3 h-3" />
                            {template.setupTime}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <CardDescription className="text-gray-300 text-sm leading-relaxed">
                    {template.description}
                  </CardDescription>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {template.tags?.map((tag) => (
                      <Badge 
                        key={tag} 
                        variant="outline" 
                        className="text-xs border-gray-600 text-gray-400"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Value Metrics */}
                  <div className="bg-gray-800/30 rounded-lg p-3 space-y-2">
                    <div className="text-xs text-green-400 font-medium">💰 {template.estimatedValue}</div>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>👥 {template.usageCount.toLocaleString()} users</span>
                      <span>⭐ {template.rating}/5</span>
                    </div>
                    <div className="text-xs text-blue-400">🚀 {template.popularity}% success rate</div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => useTemplateMutation.mutate(template.id)}
                      disabled={useTemplateMutation.isPending}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      size="sm"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Use Template
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-600 text-gray-300 hover:bg-gray-800"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
                </Card>
              </ScrollRevealItem>
            ))}
          </ScrollRevealContainer>
        )}

        {/* Empty State */}
        {!templatesLoading && displayTemplates.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No templates found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
        
        {/* No results state for categories */}
        {!templatesLoading && displayTemplates.length === 0 && !searchTerm && selectedCategory !== "all" && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No templates in this category</h3>
            <p className="text-gray-500">Switch to "All Templates" to see available options</p>
          </div>
        )}
      </div>
      
      <MobileHamburgerMenu />
    </div>
  );
}