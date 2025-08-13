import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Eye, 
  MessageSquare, 
  Star,
  MapPin,
  Clock,
  DollarSign,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

const InnovationPlatform = () => {
  const featuredIdeas = [
    {
      id: 1,
      title: "AI-Powered Personal Fitness Coach",
      description: "Mobile app that creates personalized workout plans using computer vision and machine learning.",
      author: "Sarah Chen",
      category: "Health & Fitness",
      tags: ["AI", "Fitness", "Mobile App", "Computer Vision"],
      score: "85/100",
      funding: "$500K",
      views: 1247,
      likes: 89,
      comments: 23,
      location: "San Francisco, CA",
      timeAgo: "2 days ago"
    },
    {
      id: 2,
      title: "Sustainable Packaging Solutions",
      description: "Biodegradable packaging made from agricultural waste for e-commerce companies.",
      author: "Michael Rodriguez",
      category: "Sustainability",
      tags: ["Sustainability", "E-commerce", "Manufacturing", "Green Tech"],
      score: "78/100",
      funding: "$1.2M",
      views: 892,
      likes: 67,
      comments: 15,
      location: "Austin, TX",
      timeAgo: "1 week ago"
    },
    {
      id: 3,
      title: "Virtual Reality Learning Platform",
      description: "Immersive VR education platform for STEM subjects in K-12 schools.",
      author: "Dr. Emily Watson",
      category: "Education",
      tags: ["VR", "Education", "STEM", "K-12"],
      score: "72/100",
      funding: "$800K",
      views: 654,
      likes: 45,
      comments: 12,
      location: "Boston, MA",
      timeAgo: "3 days ago"
    },
    {
      id: 4,
      title: "Smart Home Energy Optimizer",
      description: "IoT system that automatically optimizes home energy consumption and reduces utility costs.",
      author: "Alex Kim",
      category: "Smart Home",
      tags: ["IoT", "Smart Home", "Energy", "Automation"],
      score: "81/100",
      funding: "$650K",
      views: 1156,
      likes: 78,
      comments: 19,
      location: "Seattle, WA",
      timeAgo: "5 days ago"
    }
  ];

  const categories = [
    { name: "Health & Fitness", count: 45, color: "bg-success" },
    { name: "Sustainability", count: 32, color: "bg-info" },
    { name: "Education", count: 28, color: "bg-warning" },
    { name: "Smart Home", count: 23, color: "bg-porter-purple" },
    { name: "AI & Machine Learning", count: 67, color: "bg-porter-blue" }
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Innovation Platform
          </h1>
          <p className="text-muted-foreground">
            Discover groundbreaking ideas and connect with investors
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search ideas, categories, or authors..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Navigation Tabs */}
        <Tabs defaultValue="browse" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="browse">Browse Ideas</TabsTrigger>
            <TabsTrigger value="investors">Find Investors</TabsTrigger>
            <TabsTrigger value="submissions">My Submissions</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-6">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Featured Ideas</h2>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Trending</Badge>
                    <Badge variant="outline">Most Funded</Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {featuredIdeas.map((idea) => (
                    <Card key={idea.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="secondary" className="mb-2">
                            {idea.category}
                          </Badge>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-porter-blue">
                              {idea.score}
                            </div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                        </div>
                        <CardTitle className="text-lg">{idea.title}</CardTitle>
                        <CardDescription>{idea.description}</CardDescription>
                      </CardHeader>
                      
                      <CardContent>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {idea.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                            <span>{idea.views}</span>
                            <Star className="w-4 h-4 text-muted-foreground ml-2" />
                            <span>{idea.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-success" />
                            <span className="font-semibold">{idea.funding}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                          <span>by {idea.author}</span>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{idea.location}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{idea.timeAgo}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                            <Button size="sm" variant="porter">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Contact
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Categories */}
                <Card>
                  <CardHeader>
                    <CardTitle>Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {categories.map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-sm">{category.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {category.count}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-success" />
                        <span className="text-sm">Total Ideas</span>
                      </div>
                      <span className="font-semibold">1,234</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-info" />
                        <span className="text-sm">Active Users</span>
                      </div>
                      <span className="font-semibold">8,567</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-warning" />
                        <span className="text-sm">Funding Raised</span>
                      </div>
                      <span className="font-semibold">$45.2M</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="investors" className="mt-6">
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Investor Network</h3>
              <p className="text-muted-foreground mb-6">
                Connect with investors looking for innovative opportunities
              </p>
              <Button variant="porter">Coming Soon</Button>
            </div>
          </TabsContent>

          <TabsContent value="submissions" className="mt-6">
            <div className="text-center py-12">
              <Zap className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your Submissions</h3>
              <p className="text-muted-foreground mb-6">
                Track your submitted ideas and their performance
              </p>
              <Button variant="porter">View Submissions</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default InnovationPlatform;