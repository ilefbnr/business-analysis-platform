import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  Zap, 
  TrendingUp,
  MessageSquare,
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  LineChart
} from 'lucide-react';

const BusinessDashboard = () => {
  const porterForces = [
    {
      name: "Competitive Rivalry",
      level: "High",
      color: "bg-destructive",
      icon: Users,
      description: "Intense competition with established players"
    },
    {
      name: "Supplier Power", 
      level: "Medium",
      color: "bg-warning",
      icon: Package,
      description: "Multiple suppliers available"
    },
    {
      name: "Buyer Power",
      level: "Medium-High", 
      color: "bg-warning",
      icon: ShoppingCart,
      description: "Price-sensitive customers"
    },
    {
      name: "Threat of Substitutes",
      level: "Low-Medium",
      color: "bg-success",
      icon: Zap,
      description: "Limited direct alternatives"
    },
    {
      name: "Threat of New Entrants",
      level: "Medium",
      color: "bg-warning", 
      icon: TrendingUp,
      description: "Moderate barriers to entry"
    }
  ];

  const keyInsights = [
    "Market dominated by 3-4 major players",
    "Price competition is fierce", 
    "High marketing costs required"
  ];

  const recommendations = [
    "Consider differentiation strategies",
    "Focus on value proposition",
    "Build strategic partnerships"
  ];

  const viabilityScore = 72;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Business Analysis Dashboard
            </h1>
            <p className="text-muted-foreground">
              Porter's 5 Forces Analysis for: <span className="font-semibold">Farm-to-Consumer Platform</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Ask Porter Bot
            </Button>
            <Button variant="porter">
              <Upload className="w-4 h-4 mr-2" />
              Upload Pitch Video
            </Button>
          </div>
        </div>

        {/* Porter's 5 Forces Cards */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {porterForces.map((force, index) => {
            const Icon = force.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <h3 className="font-semibold text-sm">{force.name}</h3>
                  </div>
                  <Badge 
                    variant="secondary"
                    className={`${force.color} text-white mb-2`}
                  >
                    {force.level}
                  </Badge>
                  <p className="text-xs text-muted-foreground">{force.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Analysis */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Competitive Rivalry - Detailed Analysis
                </CardTitle>
                <CardDescription>
                  Intense competition with established players
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="insights" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="insights">Key Insights</TabsTrigger>
                    <TabsTrigger value="data">Data Visualization</TabsTrigger>
                    <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="insights" className="mt-4">
                    <div className="space-y-3">
                      {keyInsights.map((insight, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span className="text-sm">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="data" className="mt-4">
                    <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <LineChart className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                        <h3 className="font-semibold mb-1">Market Opportunity Trends</h3>
                        <p className="text-sm text-muted-foreground">Interactive chart showing growth trajectory</p>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="recommendations" className="mt-4">
                    <div className="space-y-3">
                      {recommendations.map((rec, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-porter-blue rounded-full" />
                          <span className="text-sm">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Viability Score */}
            <Card>
              <CardHeader>
                <CardTitle>Overall Viability Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-4xl font-bold text-porter-blue mb-2">
                  {viabilityScore}/100
                </div>
                <Badge variant="secondary" className="bg-success text-white mb-4">
                  Good Potential
                </Badge>
                <Progress value={viabilityScore} className="mb-4" />
                <p className="text-sm text-muted-foreground">
                  Your idea shows strong market potential with manageable risks.
                </p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat with Porter Bot
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Pitch Video
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Export Full Report
                </Button>
              </CardContent>
            </Card>

            {/* Risk Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Risk Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-destructive/10 rounded-lg">
                  <h4 className="font-semibold text-sm text-destructive mb-1">
                    High Competition
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Consider differentiation strategies
                  </p>
                </div>
                <div className="p-3 bg-warning/10 rounded-lg">
                  <h4 className="font-semibold text-sm text-warning mb-1">
                    Buyer Power
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Focus on value proposition
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;