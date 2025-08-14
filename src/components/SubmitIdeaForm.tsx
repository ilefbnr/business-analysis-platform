import React, { useState } from "react";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Lightbulb, Target, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

type UserRole = 'startup' | 'company' | 'investor'|null;

const enhancementSuggestions = [
  "Add specific target demographics",
  "Include revenue projections", 
  "Mention key partnerships",
  "Describe technology stack",
  "Outline go-to-market strategy",
  "Define success metrics"
];

const SubmitIdeaForm = () => {
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState({
    marketViability: false,
    competitiveEdge: false,
    revenueModel: false,
    teamCapability: false,
    problem: false,
    solution: false,
    input: false,
    output: false,
    targetMarket: false,
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRunningPipeline, setIsRunningPipeline] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Upload CSV files immediately
  const handleUpload = async (files: File[]) => {
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      const response = await fetch("http://127.0.0.1:7000/upload-csv", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      toast({ title: "Files uploaded successfully", description: `${files.length} file(s)` });
    } catch (err: any) {
      console.error(err);
      toast({ title: "Upload Error", description: err.message, variant: "destructive" });
    }
  };

  // Analyze idea when button clicked
  const handleAnalyze = async () => {
    if (!description.trim()) {
      toast({
        title: "No description provided",
        description: "Please describe your business idea before running analysis.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('http://127.0.0.1:8090/verify_idea', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea: description }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await response.json(); // Consume the initial response

      // Fetch the full idea report
      const reportResponse = await fetch('http://127.0.0.1:8090/idea_report');
      if (!reportResponse.ok) {
        throw new Error(`HTTP error! status: ${reportResponse.status}`);
      }
      const reportData = await reportResponse.json();
      setAnalysisResult(reportData);

      toast({
        title: "Analysis Complete",
        description: "Your idea has been verified and enhanced!",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: (error as Error).message,
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunPipeline = async () => {
    setIsRunningPipeline(true);
    try {
      const response = await fetch('http://127.0.0.1:8090/run_pipeline', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea: description }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await response.json();

      toast({
        title: "Pipeline Complete",
        description: "Your full analysis is ready! Redirecting to dashboard...",
      });

      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Pipeline Failed",
        description: (error as Error).message,
        variant: "destructive",
      });
    } finally {
      setIsRunningPipeline(false);
    }
  };

  // Run workflow for CSV analysis
  const handleRunWorkflow = async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No files uploaded",
        description: "Please upload CSV files before running workflow.",
        variant: "destructive",
      });
      return;
    }

    try {
      toast({ title: "Workflow Started", description: "Generating your business report..." });
     
      const response = await fetch("http://127.0.0.1:7000/run-workflow");
      if (!response.ok) throw new Error("Workflow failed");

      const data = await response.json();

      const fileName = data.report_filename
      console.log("Report filename:", fileName)
      const responsen = await fetch("http://127.0.0.1:7000/reports/"+fileName, {
        method: "GET",
      })
      const blob = await responsen.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `strategic_analysis_${new Date().toISOString().slice(0, 10)}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      toast({
        title: "Workflow Complete",
        description: `Report generated: ${data.report_filename}`,
      });
      console.log("Workflow result:", data);

    } catch (err: any) {
      console.error(err);
      toast({
        title: "Workflow Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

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
                    placeholder="Describe your business idea..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                  <div className="text-sm text-muted-foreground mt-2">
                    {description.length} characters
                  </div>
                </div>

                {/* File Upload */}
                <div className="flex items-center gap-2">
                  <input
                    id="file-upload"
                    type="file"
                    accept=".csv"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files) {
                        const filesArray = Array.from(e.target.files);
                        setUploadedFiles(filesArray);
                        handleUpload(filesArray); // Upload immediately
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
                    {uploadedFiles.length > 0 ? `${uploadedFiles.length} file${uploadedFiles.length !== 1 ? "s" : ""} uploaded` : "Optional"}
                  </span>
                </div>

                {/* Analyze Data Button */}
                <Button
                  onClick={handleAnalyze}
                  variant="porter" 
                  size="lg" 
                  className="w-full"
                  disabled={!description.trim() || isAnalyzing}
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Idea →'}
                </Button>

                {/* Run Workflow Button for CSV Analysis */}
                {uploadedFiles.length > 0 && (
                  <Button
                    onClick={handleRunWorkflow}
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    Run CSV Analysis →
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Analysis Result */}
            {analysisResult && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Idea Analysis Report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold">Enhanced Idea:</h3>
                    <p className="text-sm">{analysisResult?.idea}</p>
                  </div>
                  {analysisResult?.analysis && (
                    <div>
                      <h3 className="font-semibold">Analysis:</h3>
                      <p className="text-sm">FinTech: {analysisResult.analysis.is_fintech ? 'Yes' : 'No'}</p>
                      <p className="text-sm">FinTech Score: {analysisResult.analysis.fintech_score}</p>
                      <p className="text-sm">Completeness Score: {analysisResult.analysis.completeness_score}</p>
                      <p className="text-sm">Feasibility Score: {analysisResult.analysis.feasibility_score}</p>
                      <p className="text-sm">Overall Score: {analysisResult.analysis.overall_score}</p>
                      <p className="text-sm">Category: {analysisResult.analysis.category}</p>
                      <p className="text-sm">Recommendation: {analysisResult.analysis.recommendation}</p>
                      <p className="text-sm">Feedback: {analysisResult.analysis.feedback}</p>
                    </div>
                  )}
                  {analysisResult?.analysis?.missing_elements && (
                    <div>
                      <h3 className="font-semibold">Missing Elements:</h3>
                      <ul className="list-disc pl-5 text-sm">
                        {analysisResult.analysis.missing_elements.map((item: string, index: number) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {analysisResult?.analysis?.strengths && (
                    <div>
                      <h3 className="font-semibold">Strengths:</h3>
                      <ul className="list-disc pl-5 text-sm">
                        {analysisResult.analysis.strengths.map((item: string, index: number) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {analysisResult?.timestamp && (
                    <div>
                      <h3 className="font-semibold">Timestamp:</h3>
                      <p className="text-sm">{analysisResult.timestamp}</p>
                    </div>
                  )}
                  <Button 
                    onClick={handleRunPipeline}
                    variant="porter" 
                    size="lg" 
                    className="w-full mt-4"
                    disabled={isRunningPipeline}
                  >
                    {isRunningPipeline ? 'Running...' : 'Run Full Pipeline →'}
                  </Button>
                </CardContent>
              </Card>
            )}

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
                      onClick={() => setDescription(prev => prev + ' ' + suggestion)}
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
                {[
                  { id: "market-viability", label: "Market Viability", desc: "Clear target market and demand", icon: Target, key: "marketViability" },
                  { id: "competitive-edge", label: "Competitive Edge", desc: "Unique value proposition", icon: Users, key: "competitiveEdge" },
                  { id: "revenue-model", label: "Revenue Model", desc: "Sustainable monetization strategy", icon: DollarSign, key: "revenueModel" },
                  { id: "team-capability", label: "Team Capability", desc: "Skills to execute the vision", icon: Users, key: "teamCapability" }
                ].map((item) => (
                  <div className="flex items-center space-x-2" key={item.id}>
                    <Checkbox
                      id={item.id}
                      checked={requirements[item.key as keyof typeof requirements]}
                      onCheckedChange={(checked) =>
                        setRequirements(prev => ({ ...prev, [item.key]: checked as boolean }))
                      }
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label htmlFor={item.id} className="text-sm font-medium flex items-center gap-2">
                        <item.icon className="w-4 h-4 text-success" />
                        {item.label}
                      </label>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="problem"
                    checked={requirements.problem}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, problem: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="problem" className="text-sm font-medium flex items-center gap-2">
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
                    id="solution"
                    checked={requirements.solution}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, solution: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="solution" className="text-sm font-medium flex items-center gap-2">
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
                    checked={requirements.input}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, input: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="input" className="text-sm font-medium flex items-center gap-2">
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
                    checked={requirements.output}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, output: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="output" className="text-sm font-medium flex items-center gap-2">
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
                    checked={requirements.targetMarket}
                    onCheckedChange={(checked) => 
                      setRequirements(prev => ({ ...prev, targetMarket: checked as boolean }))
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="target-market" className="text-sm font-medium flex items-center gap-2">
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
