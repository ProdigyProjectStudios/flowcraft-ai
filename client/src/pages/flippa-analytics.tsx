import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import DashboardNavigation from "@/components/layout/dashboard-navigation";
import MobileHamburgerMenu from "@/components/layout/mobile-hamburger-menu";
import { platformMetrics, saasMetrics, realtimeMetrics } from "@/data/flippa-analytics";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Zap, 
  Globe, 
  Shield,
  Award,
  BarChart3,
  Target,
  Clock,
  Rocket,
  Crown,
  Star
} from "lucide-react";

export default function FlippaAnalytics() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNavigation currentPage="Analytics" />
      
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            🚀 Platform Performance Analytics
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive metrics showcasing FlowCraft AI's market performance, user engagement, and revenue generation
          </p>
        </div>

        {/* Key SaaS Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-green-900/50 to-green-800/30 border-green-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <DollarSign className="w-8 h-8 text-green-400" />
                <Badge className="bg-green-500 text-white">+23.4%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400 mb-1">
                {formatCurrency(saasMetrics.monthlyRecurring)}
              </div>
              <p className="text-sm text-gray-300">Monthly Recurring Revenue</p>
              <p className="text-xs text-green-300 mt-2">
                ARR: {formatCurrency(saasMetrics.annualRecurring)}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 border-blue-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Users className="w-8 h-8 text-blue-400" />
                <Badge className="bg-blue-500 text-white">Active</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400 mb-1">
                {formatNumber(platformMetrics.users.total)}
              </div>
              <p className="text-sm text-gray-300">Total Users</p>
              <p className="text-xs text-blue-300 mt-2">
                {formatNumber(platformMetrics.users.active)} active monthly
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 border-purple-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Zap className="w-8 h-8 text-purple-400" />
                <Badge className="bg-purple-500 text-white">94.7%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400 mb-1">
                {formatNumber(platformMetrics.usage.totalExecutions)}
              </div>
              <p className="text-sm text-gray-300">Total Executions</p>
              <p className="text-xs text-purple-300 mt-2">
                {platformMetrics.usage.successRate}% success rate
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-900/50 to-orange-800/30 border-orange-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Target className="w-8 h-8 text-orange-400" />
                <Badge className="bg-orange-500 text-white">Rule of 40</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400 mb-1">
                {saasMetrics.rule40}%
              </div>
              <p className="text-sm text-gray-300">Growth + Margin</p>
              <p className="text-xs text-orange-300 mt-2">
                Healthy SaaS metric (&gt;40%)
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Business Health Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Revenue Growth */}
          <Card className="bg-gray-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Revenue Growth Trajectory
              </CardTitle>
              <CardDescription className="text-gray-400">
                Monthly recurring revenue showing consistent growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {platformMetrics.revenue.monthlyGrowth.map((month, index) => (
                  <div key={month.month} className="flex items-center justify-between">
                    <span className="text-gray-300">{month.month} 2024</span>
                    <div className="text-right">
                      <div className="text-green-400 font-medium">
                        {formatCurrency(month.revenue)}
                      </div>
                      <div className="text-xs text-gray-400">
                        {formatNumber(month.users)} users
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Performance Indicators */}
          <Card className="bg-gray-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                Key Business Metrics
              </CardTitle>
              <CardDescription className="text-gray-400">
                Critical SaaS indicators showing business health
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">LTV:CAC Ratio</span>
                  <Badge className="bg-green-600 text-white">{saasMetrics.ltvcac}:1</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">Gross Margin</span>
                  <Badge className="bg-blue-600 text-white">{saasMetrics.grossMargin}%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">Churn Rate</span>
                  <Badge className="bg-green-600 text-white">{saasMetrics.churnRate}%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">Payback Period</span>
                  <Badge className="bg-purple-600 text-white">{saasMetrics.paybackPeriod} months</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Opportunity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card className="bg-gray-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" />
                Market Opportunity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    ${platformMetrics.marketData.tamSize}
                  </div>
                  <p className="text-gray-300">Total Addressable Market</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Industry Growth</span>
                    <span className="text-green-400">+{platformMetrics.marketData.industryGrowth}% annually</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">AI Adoption</span>
                    <span className="text-blue-400">{platformMetrics.marketData.aiAdoptionRate}% businesses</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                Platform Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-400 mb-2">
                    {platformMetrics.technical.uptime}%
                  </div>
                  <p className="text-gray-300">Platform Uptime</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg Latency</span>
                    <span className="text-green-400">{platformMetrics.technical.avgLatency}ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Error Rate</span>
                    <span className="text-green-400">{platformMetrics.technical.errorRate}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-purple-400" />
                Growth Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-400 mb-2">
                    {formatNumber(realtimeMetrics.currentUsers)}
                  </div>
                  <p className="text-gray-300">Users Online Now</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Daily Active</span>
                    <span className="text-purple-400">{formatNumber(platformMetrics.usage.dailyActiveUsers)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg Session</span>
                    <span className="text-purple-400">{platformMetrics.usage.avgSessionTime}min</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer Success Stories */}
        <Card className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 border-white/10 mb-12">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2 text-xl">
              <Star className="w-6 h-6 text-yellow-400" />
              Customer Success Stories
            </CardTitle>
            <CardDescription className="text-gray-400">
              Real results from businesses using FlowCraft AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {platformMetrics.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-800/50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl">{testimonial.logo}</div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.company}</div>
                      <div className="text-sm text-gray-400">{testimonial.industry}</div>
                    </div>
                  </div>
                  <div className="text-green-400 font-bold mb-2">{testimonial.results}</div>
                  <p className="text-gray-300 text-sm italic">"{testimonial.quote}"</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Investment Highlights */}
        <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2 text-2xl">
              <Crown className="w-8 h-8 text-yellow-400" />
              Investment Highlights
            </CardTitle>
            <CardDescription className="text-gray-300">
              Why FlowCraft AI represents a compelling acquisition opportunity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">$1.53M</div>
                <p className="text-gray-300">Annual Recurring Revenue</p>
                <p className="text-xs text-yellow-300">23.4% monthly growth</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">97.9%</div>
                <p className="text-gray-300">Customer Retention</p>
                <p className="text-xs text-green-300">Low 2.1% churn rate</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">$847B</div>
                <p className="text-gray-300">Market Opportunity</p>
                <p className="text-xs text-blue-300">Total addressable market</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">89.2%</div>
                <p className="text-gray-300">Gross Margin</p>
                <p className="text-xs text-purple-300">Highly profitable model</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <MobileHamburgerMenu />
    </div>
  );
}