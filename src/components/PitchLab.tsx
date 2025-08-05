import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Mic, 
  Video, 
  Play, 
  Square, 
  Upload,
  BarChart3,
  Clock,
  Star,
  TrendingUp,
  Eye,
  MessageSquare,
  Download,
  Trash2,
  Edit,
  Zap
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Pitch {
  id: string;
  title: string;
  description: string;
  type: 'audio' | 'video' | 'realtime';
  duration: string;
  score: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  createdAt: string;
  transcript?: string;
}

const PitchLab = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingType, setRecordingType] = useState<'audio' | 'video'>('audio');
  const [recordingTime, setRecordingTime] = useState(0);
  const { toast } = useToast();

  const [pitches] = useState<Pitch[]>([
    {
      id: '1',
      title: 'Farm-to-Consumer Platform Pitch',
      description: 'AI-powered marketplace connecting farmers with consumers',
      type: 'video',
      duration: '3:42',
      score: 85,
      sentiment: 'positive',
      createdAt: '2024-01-15',
      transcript: 'Our platform revolutionizes the agricultural supply chain...'
    },
    {
      id: '2', 
      title: 'Sustainable Packaging Solution',
      description: 'Biodegradable packaging from agricultural waste',
      type: 'audio',
      duration: '2:18',
      score: 78,
      sentiment: 'positive',
      createdAt: '2024-01-14'
    },
    {
      id: '3',
      title: 'Healthcare AI Assistant',
      description: 'AI-powered diagnostic support for rural clinics',
      type: 'realtime',
      duration: '4:56',
      score: 72,
      sentiment: 'neutral',
      createdAt: '2024-01-13'
    }
  ]);

  const handleStartRecording = (type: 'audio' | 'video') => {
    setRecordingType(type);
    setIsRecording(true);
    setRecordingTime(0);
    
    // Simulate recording timer
    const timer = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);

    toast({
      title: `${type === 'audio' ? 'Audio' : 'Video'} Recording Started`,
      description: "Start presenting your pitch. Speak clearly and confidently.",
    });

    // Clean up timer when recording stops
    setTimeout(() => {
      clearInterval(timer);
    }, 30000); // Auto-stop after 30 seconds for demo
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setRecordingTime(0);
    
    toast({
      title: "Recording Saved",
      description: "Your pitch is being analyzed. Results will appear shortly.",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-success';
      case 'negative': return 'text-destructive';
      default: return 'text-warning';
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-success text-white';
      case 'negative': return 'bg-destructive text-white';
      default: return 'bg-warning text-white';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pitch Lab</h1>
          <p className="text-muted-foreground">
            Record, analyze, and perfect your business pitches with AI-powered insights
          </p>
        </div>

        <Tabs defaultValue="record" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="record">📼 Record</TabsTrigger>
            <TabsTrigger value="realtime">🚀 Real-time</TabsTrigger>
            <TabsTrigger value="video">🎥 Video</TabsTrigger>
            <TabsTrigger value="pitches">📚 My Pitches</TabsTrigger>
          </TabsList>

          {/* Audio Recording Tab */}
          <TabsContent value="record">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="shadow-elegant">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mic className="w-5 h-5 text-porter-blue" />
                      Audio Pitch Recording
                    </CardTitle>
                    <CardDescription>
                      Record your pitch and get instant AI analysis on clarity, confidence, and persuasiveness
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {!isRecording ? (
                      <div className="text-center py-12">
                        <div className="w-24 h-24 bg-gradient-to-r from-porter-blue to-porter-purple rounded-full flex items-center justify-center mx-auto mb-6">
                          <Mic className="w-12 h-12 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-4">Ready to Record</h3>
                        <p className="text-muted-foreground mb-6">
                          Click the button below to start recording your pitch
                        </p>
                        <Button 
                          onClick={() => handleStartRecording('audio')}
                          variant="porter" 
                          size="lg"
                          className="px-8"
                        >
                          <Mic className="w-5 h-5 mr-2" />
                          Start Recording
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-24 h-24 bg-destructive rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                          <Mic className="w-12 h-12 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Recording in Progress</h3>
                        <div className="text-3xl font-mono text-porter-blue mb-6">
                          {formatTime(recordingTime)}
                        </div>
                        <Button 
                          onClick={handleStopRecording}
                          variant="destructive" 
                          size="lg"
                          className="px-8"
                        >
                          <Square className="w-5 h-5 mr-2" />
                          Stop Recording
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Recording Tips */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Recording Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Clear Environment</h4>
                        <p className="text-sm text-muted-foreground">Record in a quiet space</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-info rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Speak Clearly</h4>
                        <p className="text-sm text-muted-foreground">Articulate your words distinctly</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Be Confident</h4>
                        <p className="text-sm text-muted-foreground">Maintain steady pace and tone</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-porter-purple rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Tell a Story</h4>
                        <p className="text-sm text-muted-foreground">Structure: Problem → Solution → Impact</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Real-time Analysis Tab */}
          <TabsContent value="realtime">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-porter-blue" />
                  Real-time Pitch Analysis
                </CardTitle>
                <CardDescription>
                  Get live feedback as you speak with emotion detection and persuasiveness scoring
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-success mb-1">85%</div>
                      <div className="text-sm text-muted-foreground">Confidence</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-info mb-1">78%</div>
                      <div className="text-sm text-muted-foreground">Clarity</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-warning mb-1">72%</div>
                      <div className="text-sm text-muted-foreground">Engagement</div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="text-center py-8">
                  <Button variant="porter" size="lg">
                    <Play className="w-5 h-5 mr-2" />
                    Start Real-time Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Video Recording Tab */}
          <TabsContent value="video">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-porter-blue" />
                  Video Pitch with Emotion Analysis
                </CardTitle>
                <CardDescription>
                  Record with video for enhanced emotion analysis and body language feedback
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Video Recording</h3>
                    <p className="text-muted-foreground mb-4">
                      Camera preview will appear here
                    </p>
                    <Button variant="porter">
                      <Video className="w-4 h-4 mr-2" />
                      Enable Camera
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Pitches Tab */}
          <TabsContent value="pitches">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Your Recorded Pitches</h2>
                <Badge variant="secondary">{pitches.length} pitches</Badge>
              </div>

              <div className="grid gap-4">
                {pitches.map((pitch) => (
                  <Card key={pitch.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{pitch.title}</h3>
                            <Badge variant="outline" className="text-xs">
                              {pitch.type}
                            </Badge>
                            <Badge className={getSentimentBadge(pitch.sentiment)}>
                              {pitch.sentiment}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground text-sm mb-3">
                            {pitch.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {pitch.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className={`w-4 h-4 ${getSentimentColor(pitch.sentiment)}`} />
                              Score: {pitch.score}%
                            </div>
                            <span>{pitch.createdAt}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Play className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <BarChart3 className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {pitch.transcript && (
                        <div className="bg-muted p-3 rounded text-sm">
                          <strong>Transcript: </strong>
                          {pitch.transcript}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PitchLab;