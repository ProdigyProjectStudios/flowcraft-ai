import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import { 
  Trophy, 
  Star, 
  TrendingUp, 
  Award, 
  Crown, 
  Zap, 
  Rocket,
  Building,
  Gauge,
  Library,
  Bot,
  Workflow,
  Target,
  Gift
} from "lucide-react";
import { format } from "date-fns";

const iconMap: Record<string, React.ComponentType<any>> = {
  Trophy,
  Star,
  Award,
  Crown,
  Zap,
  Rocket,
  Building,
  Gauge,
  Library,
  Bot,
  Workflow,
  Target,
  Gift,
};

const rarityColors = {
  common: "bg-gray-500",
  rare: "bg-blue-500", 
  epic: "bg-purple-500",
  legendary: "bg-yellow-500"
};

const categoryColors = {
  creativity: "bg-green-500",
  efficiency: "bg-blue-500",
  productivity: "bg-purple-500",
  collaboration: "bg-orange-500"
};

export default function KarmaPage() {
  const { data: karmaProfile, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/karma/profile"],
  });

  const { data: allBadges, isLoading: badgesLoading } = useQuery({
    queryKey: ["/api/karma/badges"],
  });

  const initializeKarma = async () => {
    try {
      const response = await fetch("/api/karma/initialize", {
        method: "POST",
      });
      const result = await response.json();
      console.log("Karma system initialized:", result);
      window.location.reload(); // Refresh to show new badges
    } catch (error) {
      console.error("Failed to initialize karma system:", error);
    }
  };

  if (profileLoading || badgesLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  const earnedBadges = karmaProfile?.badges || [];
  const totalKarma = karmaProfile?.totalKarma || 0;
  const karmaHistory = karmaProfile?.karmaHistory || [];
  const availableBadges = allBadges || [];

  // Calculate next badge progress
  const nextBadge = availableBadges
    .filter(badge => !earnedBadges.find(earned => earned.badgeId === badge.id))
    .sort((a, b) => a.requiredPoints - b.requiredPoints)
    .find(badge => badge.requiredPoints > totalKarma);

  const progress = nextBadge 
    ? Math.min((totalKarma / nextBadge.requiredPoints) * 100, 100)
    : 100;

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <DashboardNavigation currentPage="Karma" />

      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Workflow Karma
          </h1>
          <p className="text-gray-400">
            Earn points and badges for creative and efficient workflow designs
          </p>
        </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-black/40 backdrop-blur-lg border-white/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Total Karma</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalKarma}</div>
            <p className="text-xs text-gray-400">
              Points earned from workflow activities
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-lg border-white/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Badges Earned</CardTitle>
            <Award className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{earnedBadges.length}</div>
            <p className="text-xs text-gray-400">
              Out of {availableBadges.length} total badges
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-lg border-white/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Recent Activity</CardTitle>
            <Star className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{karmaHistory.length}</div>
            <p className="text-xs text-gray-400">
              Karma-earning actions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Next Badge Progress */}
      {nextBadge && (
        <Card className="bg-black/40 backdrop-blur-lg border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Target className="h-5 w-5 text-yellow-400" />
              Next Badge Progress
            </CardTitle>
            <CardDescription className="text-gray-400">
              You're working towards the "{nextBadge.name}" badge
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-300">{nextBadge.name}</span>
              <span className="text-sm text-gray-400">
                {totalKarma} / {nextBadge.requiredPoints} points
              </span>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-gray-400">
              {nextBadge.description}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Tabs for different sections */}
      <Tabs defaultValue="badges" className="space-y-4">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-0 h-auto sm:h-10">
          <TabsTrigger value="badges" className="data-[state=active]:bg-primary/20">My Badges</TabsTrigger>
          <TabsTrigger value="available" className="data-[state=active]:bg-primary/20">Available Badges</TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-primary/20">Karma History</TabsTrigger>
        </TabsList>

        {/* My Badges */}
        <TabsContent value="badges" className="space-y-4">
          {earnedBadges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {earnedBadges.map((userBadge: any) => {
                const badge = userBadge.badge;
                const IconComponent = iconMap[badge.icon] || Award;
                
                return (
                  <Card key={userBadge.id} className="relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-full h-1 ${rarityColors[badge.rarity as keyof typeof rarityColors]}`} />
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg ${badge.color}`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <Badge variant="secondary" className="capitalize">
                          {badge.rarity}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{badge.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        {badge.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Earned {format(new Date(userBadge.earnedAt), "MMM d, yyyy")}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No badges yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create workflows and use the platform to earn your first badge!
                </p>
                <Button onClick={initializeKarma}>
                  Initialize Karma System
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Available Badges */}
        <TabsContent value="available" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableBadges.map((badge: any) => {
              const IconComponent = iconMap[badge.icon] || Award;
              const isEarned = earnedBadges.find((earned: any) => earned.badgeId === badge.id);
              const canEarn = totalKarma >= badge.requiredPoints;
              
              return (
                <Card 
                  key={badge.id} 
                  className={`relative overflow-hidden ${
                    isEarned ? 'border-green-500/50 bg-green-50/50 dark:bg-green-950/20' : 
                    canEarn ? 'border-yellow-500/50 bg-yellow-50/50 dark:bg-yellow-950/20' : 
                    'opacity-75'
                  }`}
                >
                  <div className={`absolute top-0 left-0 w-full h-1 ${rarityColors[badge.rarity as keyof typeof rarityColors]}`} />
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-lg ${badge.color} ${!isEarned && !canEarn ? 'opacity-50' : ''}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="secondary" className="capitalize">
                          {badge.rarity}
                        </Badge>
                        {isEarned && (
                          <Badge variant="default" className="bg-green-500">
                            Earned
                          </Badge>
                        )}
                        {!isEarned && canEarn && (
                          <Badge variant="default" className="bg-yellow-500">
                            Ready
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{badge.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      {badge.description}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <Badge variant="outline" className={`${categoryColors[badge.category as keyof typeof categoryColors]} text-white`}>
                        {badge.category}
                      </Badge>
                      <span className="text-muted-foreground">
                        {badge.requiredPoints} points
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Karma History */}
        <TabsContent value="history" className="space-y-4">
          {karmaHistory.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Recent Karma Activity</CardTitle>
                <CardDescription>
                  Your latest karma-earning actions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {karmaHistory.slice(0, 20).map((karma: any) => (
                    <div key={karma.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                      <div className="flex-1">
                        <p className="font-medium">{karma.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(karma.createdAt), "MMM d, yyyy 'at' h:mm a")}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-primary">+{karma.points}</span>
                        <p className="text-xs text-muted-foreground capitalize">
                          {karma.reason.replace(/_/g, ' ').toLowerCase()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No karma history yet</h3>
                <p className="text-muted-foreground">
                  Start creating workflows to earn karma points!
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}