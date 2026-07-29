import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Star, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export function KarmaWidget() {
  const { data: karmaProfile, isLoading } = useQuery({
    queryKey: ["/api/karma/profile"],
  });

  if (isLoading) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalKarma = karmaProfile?.totalKarma || 0;
  const badgeCount = karmaProfile?.badges?.length || 0;

  return (
    <Card className="w-full max-w-sm border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20">
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-primary">{totalKarma}</span>
                <span className="text-sm text-muted-foreground">karma</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {badgeCount} badges
                </span>
              </div>
            </div>
          </div>
          <Link href="/karma">
            <Button variant="ghost" size="sm" className="h-8 px-2">
              <TrendingUp className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function KarmaWidgetCompact() {
  const { data: karmaProfile, isLoading } = useQuery({
    queryKey: ["/api/karma/profile"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2">
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-4 w-12" />
      </div>
    );
  }

  const totalKarma = karmaProfile?.totalKarma || 0;
  const badgeCount = karmaProfile?.badges?.length || 0;

  return (
    <Link href="/karma">
      <Button variant="ghost" size="sm" className="flex items-center space-x-2 h-8">
        <Trophy className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-primary">{totalKarma}</span>
        {badgeCount > 0 && (
          <Badge variant="secondary" className="h-5 px-1.5 text-xs">
            {badgeCount}
          </Badge>
        )}
      </Button>
    </Link>
  );
}