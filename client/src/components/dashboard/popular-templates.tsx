import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import type { WorkflowTemplate } from "@shared/schema";

export default function PopularTemplates() {
  const [, setLocation] = useLocation();
  
  const { data: templates = [], isLoading } = useQuery({
    queryKey: ["/api/templates/popular"],
    retry: false,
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

  const getGradientClass = (index: number) => {
    const gradients = [
      "gradient-primary",
      "gradient-secondary", 
      "gradient-accent"
    ];
    return gradients[index % gradients.length];
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Popular Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-4 border border-neutral-200 rounded-lg animate-pulse">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-neutral-200 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 bg-neutral-200 rounded"></div>
                    <div className="h-3 w-32 bg-neutral-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const popularTemplates = templates.slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Popular Templates</CardTitle>
      </CardHeader>
      <CardContent>
        {popularTemplates.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📚</div>
            <p className="text-neutral-500 mb-4">No templates available</p>
            <Button 
              variant="outline"
              onClick={() => setLocation("/templates")}
            >
              Browse Templates
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {popularTemplates.map((template: WorkflowTemplate, index: number) => (
              <div 
                key={template.id}
                className="p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                onClick={() => setLocation("/templates")}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 ${getGradientClass(index)} rounded-lg flex items-center justify-center text-white text-sm`}>
                    {getTemplateIcon(template.category)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-neutral-800 text-sm">
                      {template.name}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                      {template.description}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-neutral-400">
                        {template.usageCount} uses
                      </span>
                      <span className="text-xs text-primary font-medium">
                        {template.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setLocation("/templates")}
                className="w-full"
              >
                View All Templates
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
