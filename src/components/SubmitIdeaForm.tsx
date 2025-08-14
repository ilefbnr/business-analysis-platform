import React, { useEffect, useState } from "react";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Lightbulb, Target, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import axios from "axios";

type UserRole = 'startup' | 'company' | 'investor'|null;

const SubmitIdeaForm = () => {
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState({
    marketViability: false,
    competitiveEdge: false,
    revenueModel: false,
    teamCapability: false,
  });
  const { toast } = useToast();
   const [userRole, setUserRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("");

    useEffect(() => {
    const fetchUserRole = async () => {
      const token = localStorage.getItem("token");
      console.log("Token from localStorage:", token);
      if (!token) {
        window.location.href = "/login";
        return;
      }
      try {
        const meRes = await axios.get("http://127.0.0.1:8000/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const role = meRes.data.role as UserRole;
        setUserRole(role);

        // Set initial tab for company/startup
        if (role === "company" || role === "startup") {
          setActiveTab("investors");
        }
      } catch (error) {
        console.error("Failed to fetch user role", error);
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };

    fetchUserRole();
  }, []);
  if (loading) return <div>Loading...</div>;
  if (!userRole) return <div className="text-red-500">Unable to determine user role</div>;

  const handleAnalyze = () => {
    if (!description.trim()) {
      toast({
        title: "Description Required",
        description: "Please provide a description of your business idea.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Analysis Started",
      description: "Your idea is being analyzed using Porter's 5 Forces framework.",
    });
    
    // Simulate analysis process
    setTimeout(() => {
      toast({
        title: "Analysis Complete",
        description: "Your comprehensive Porter's 5 Forces analysis is ready!",
        variant: "default",
      });
    }, 3000);
  };

  const enhancementSuggestions = [
    "Add specific target demographics",
    "Include revenue projections", 
    "Mention key partnerships",
    "Describe technology stack",
    "Outline go-to-market strategy",
    "Define success metrics"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent to-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Transform Your Business Idea with AI-Powered Analysis
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get comprehensive Porter's 5 Forces analysis, market insights, and strategic 
            recommendations to validate and enhance your business concept.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-porter-blue" />
                  Describe Your Business Idea
                </CardTitle>
                <CardDescription>
                  Provide as much detail as possible about your business concept, target market, and goals.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Textarea
                    placeholder="Example: A mobile app that connects local farmers directly with consumers, eliminating middlemen and providing fresh produce at competitive prices. The platform would include features like real-time inventory, delivery scheduling, and farmer profiles..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                  <div className="text-sm text-muted-foreground mt-2">
                    {description.length}/2000 characters
                  </div>
                </div>

                {userRole === "company" && (
  <div className="flex items-center gap-2">
    <Button variant="outline" size="sm">
      <Upload className="w-4 h-4 mr-2" />
      Upload Local Data
    </Button>
    <span className="text-sm text-muted-foreground">0/200 characters</span>
  </div>
)}

                <Button 
                  onClick={handleAnalyze}
                  variant="porter" 
                  size="lg" 
                  className="w-full"
                  disabled={!description.trim()}
                >
                  Analyze Idea →
                </Button>
              </CardContent>
            </Card>

            {/* Enhancement Suggestions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Enhancement Suggestions</CardTitle>
                <CardDescription>
                  Click on suggestions to automatically enhance your idea description.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {enhancementSuggestions.map((suggestion, index) => (
                    <Badge 
                      key={index}
                      variant="secondary" 
                      className="cursor-pointer hover:bg-accent-foreground hover:text-accent transition-colors"
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Requirements Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Idea Requirements</CardTitle>
                <CardDescription>
                  Your idea should meet these criteria for optimal analysis.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="market-viability"
                    checked={requirements.marketViability}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, marketViability: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="market-viability" className="text-sm font-medium flex items-center gap-2">
                      <Target className="w-4 h-4 text-success" />
                      Market Viability
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Clear target market and demand
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="competitive-edge"
                    checked={requirements.competitiveEdge}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, competitiveEdge: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="competitive-edge" className="text-sm font-medium flex items-center gap-2">
                      <Users className="w-4 h-4 text-info" />
                      Competitive Edge
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Unique value proposition
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="revenue-model"
                    checked={requirements.revenueModel}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, revenueModel: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="revenue-model" className="text-sm font-medium flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-warning" />
                      Revenue Model
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Sustainable monetization strategy
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="team-capability"
                    checked={requirements.teamCapability}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, teamCapability: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="team-capability" className="text-sm font-medium flex items-center gap-2">
                      <Users className="w-4 h-4 text-porter-purple" />
                      Team Capability
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Skills to execute the vision
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Pipeline */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Analysis Pipeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-porter-blue rounded-full"></div>
                  <span>Verif Agent Enhancement</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-muted rounded-full"></div>
                  <span>Deep Market Crawling</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-muted rounded-full"></div>
                  <span>Data Cleaning & R&G</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-muted rounded-full"></div>
                  <span>Porter's 5 Forces Analysis</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-muted rounded-full"></div>
                  <span>Strategic Recommendations</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitIdeaForm;