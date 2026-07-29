import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function QuickActions() {
  const [, setLocation] = useLocation();

  const actions = [
    {
      title: "Create Workflow",
      description: "Build a new AI workflow from scratch",
      icon: (
        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
      ),
      bgColor: "bg-primary/10",
      action: () => setLocation("/workflow-builder"),
      variant: "dashed" as const,
    },
    {
      title: "Import Workflow",
      description: "Import an existing workflow file",
      icon: (
        <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      ),
      bgColor: "bg-secondary/10",
      action: () => {
        // TODO: Implement import functionality
        alert("Import functionality coming soon!");
      },
      variant: "solid" as const,
    },
    {
      title: "Browse Templates",
      description: "Start with pre-built templates",
      icon: (
        <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a1 1 0 102 0V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
        </svg>
      ),
      bgColor: "bg-accent/10",
      action: () => setLocation("/templates"),
      variant: "solid" as const,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              onClick={action.action}
              variant={action.variant === "dashed" ? "outline" : "ghost"}
              className={`w-full justify-start h-auto p-3 ${
                action.variant === "dashed" 
                  ? "border-2 border-dashed border-neutral-200 hover:border-primary hover:bg-primary/5" 
                  : "border border-neutral-200 hover:bg-neutral-50"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${action.bgColor} rounded-lg flex items-center justify-center`}>
                  {action.icon}
                </div>
                <div className="text-left">
                  <div className="font-medium text-neutral-700">{action.title}</div>
                  <div className="text-xs text-neutral-500">{action.description}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
