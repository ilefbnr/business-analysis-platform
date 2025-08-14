import React, { useState } from "react";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Lightbulb, Target, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const { toast } = useToast();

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

  // Run workflow when button clicked
  const handleAnalyze = async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No files uploaded",
        description: "Please upload CSV files before running analysis.",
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
                  Provide as much detail as possible about your business concept, target market, and goals.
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
                    {description.length}/2000 characters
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
                    {uploadedFiles.length} file{uploadedFiles.length !== 1 ? "s" : ""} uploaded
                  </span>
                </div>

                {/* Analyze Data Button */}
                <Button
                  onClick={handleAnalyze}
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
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitIdeaForm;
