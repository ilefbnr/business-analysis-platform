import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Lightbulb, Target, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const SubmitIdeaForm = () => {
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState({
    marketViability: false,
    competitiveEdge: false,
    revenueModel: false,
    teamCapability: false,
  });
  const { toast } = useToast();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const handleUpload = async (files: File[] = uploadedFiles) => {
  if (uploadedFiles.length === 0) return;

  const formData = new FormData();
  uploadedFiles.forEach((file) => {
    formData.append("files", file); // "files" should match your Flask field name
  });

  const response = await fetch("http://127.0.0.1:8000/upload-csv", {
    method: "POST",
    body: formData,
  });

  if (response.ok) {
    console.log("Files uploaded successfully");
  } else {
    console.error("Upload failed");
  }
};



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

                <div className="flex items-center gap-2">
  <input
    id="file-upload"
    type="file"
    accept=".csv"
    multiple
    className="hidden"
    onChange={(e) => {
      if (e.target.files) {
        setUploadedFiles(Array.from(e.target.files));
      }
    }}
  />

  <Button
    variant="outline"
    size="sm"
    onClick={() => document.getElementById("file-upload")?.click()}
  >
    <Upload className="w-4 h-4 mr-2" />
    Upload CSV Data
  </Button>
  <span className="text-sm text-muted-foreground">
    {description.length}/2000 characters
  </span>
</div>
<span className="text-sm text-muted-foreground">
    {uploadedFiles.length} file{uploadedFiles.length !== 1 ? "s" : ""} uploaded
  </span>



                <Button
  onClick={async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No files uploaded",
        description: "Please upload CSV files before running analysis.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Workflow Started",
      description: "Your business report is being generated.",
    });

    try {
      const response = await fetch("http://127.0.0.1:8000/run-workflow");
      if (!response.ok) throw new Error("Workflow failed");

      const data = await response.json();
      toast({
        title: "Workflow Complete",
        description: `Report generated: ${data.report_filename}`,
      });

      console.log("Workflow result:", data);
    } catch (err) {
      console.error(err);
      toast({
        title: "Workflow Error",
        description: "Something went wrong while generating the report.",
        variant: "destructive",
      });
    }
  }}
  variant="porter"
  size="lg"
  className="w-full mt-4"
>
  Analyze Data →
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