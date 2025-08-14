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
      description: "Your idea is being analyzed using  framework.",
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
                  Describe your FinTech business idea, target market, and goals in detail
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Textarea
                    placeholder="Example: ..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                  <div className="text-sm text-muted-foreground mt-2">
                    {description.length}/200 characters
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
                      Domain
                    </label>
                    <p className="text-xs text-muted-foreground">
                       The idea must be in the FinTech sector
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
                      <Target className="w-4 h-4 text-success" />
                      Problem
                    </label>
                    <p className="text-xs text-muted-foreground">
                      What financial problem does the idea aim to solve?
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
                      <Target className="w-4 h-4 text-success" />
                      Solution
                    </label>
                    <p className="text-xs text-muted-foreground">
                       What is the proposed solution?
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="input"
                    checked={requirements.teamCapability}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, teamCapability: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="team-capability" className="text-sm font-medium flex items-center gap-2">
                     <Target className="w-4 h-4 text-success" />
                      Input
                    </label>
                    <p className="text-xs text-muted-foreground">
                      What data or resources are needed for the idea to work?(e.g., banking data, APIs, users...)
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="output"
                    checked={requirements.teamCapability}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, teamCapability: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="team-capability" className="text-sm font-medium flex items-center gap-2">
                      <Target className="w-4 h-4 text-success" />
                      Output
                    </label>
                    <p className="text-xs text-muted-foreground">
                       What is the expected result or value delivered to the user?
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="target-market"
                    checked={requirements.teamCapability}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, teamCapability: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="team-capability" className="text-sm font-medium flex items-center gap-2">
                    <Target className="w-4 h-4 text-success" />
                     Target Market
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Who are the intended users or customers?
                    </p>
                  </div>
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