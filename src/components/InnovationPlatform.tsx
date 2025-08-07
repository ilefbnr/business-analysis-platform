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

type UserRole = "startup" | "company" | "investor";

const InnovationPlatform = () => {
  const USER_ROLE = "investor" as const; 

  const featuredIdeas = [
    {
      id: 1,
      title: "AI-Powered Personal Fitness Coach",
      description: "Mobile app that creates personalized workout plans using computer vision and machine learning.",
      author: "Sarah Chen",
      tags: ["AI", "Fitness", "Mobile App", "Computer Vision"],
      score: "85/100",
      funding: "$500K",
      timeAgo: "2 days ago"
    },
    {
      id: 2,
      title: "Sustainable Packaging Solutions",
      description: "Biodegradable packaging made from agricultural waste for e-commerce companies.",
      author: "Michael Rodriguez",
      tags: ["Sustainability", "E-commerce", "Manufacturing", "Green Tech"],
      score: "78/100",
      location: "Austin, TX",
      timeAgo: "1 week ago"
    },
    {
      id: 3,
      title: "Virtual Reality Learning Platform",
      description: "Immersive VR education platform for STEM subjects in K-12 schools.",
      author: "Dr. Emily Watson",
      tags: ["VR", "Education", "STEM", "K-12"],
      score: "72/100",
      timeAgo: "3 days ago"
    },
    {
      id: 4,
      title: "Smart Home Energy Optimizer",
      description: "IoT system that automatically optimizes home energy consumption and reduces utility costs.",
      author: "Alex Kim",
      tags: ["IoT", "Smart Home", "Energy", "Automation"],
      score: "81/100",
      timeAgo: "5 days ago"
    }
  ];

  // Fonction pour déterminer les onglets disponibles selon le rôle
  const getAvailableTabs = (): Array<{value: string, label: string}> => {
    const role = USER_ROLE as UserRole;
    if (role === "investor") {
      return [
        { value: "browse", label: "Browse Ideas" }
      ];
    } else if (role === "startup" || role === "company") {
      return [
      
        { value: "investors", label: "Find Investors" },
        { value: "submissions", label: "My Submissions" }
      ];
    }
    return [];
  };

  const availableTabs = getAvailableTabs();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Innovation Platform
          </h1>
          <p className="text-gray-600">
            Discover groundbreaking ideas and connect with investors
          </p>
          {/* Indicateur de rôle pour le développement */}
          <div className="mt-2">
            <Badge variant="outline" className="text-xs">
              Current Role: {USER_ROLE.charAt(0).toUpperCase() + USER_ROLE.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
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
          <TabsList className={`grid w-full grid-cols-${availableTabs.length}`}>
            {availableTabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="browse" className="mt-6">
            <div>
              {/* Main Content */}
              <div className="lg:col-span-3">
                <div className="grid md:grid-cols-3 gap-6">
                  {featuredIdeas.map((idea) => (
                    <Card key={idea.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-right">
                            <div className="text-sm font-semibold text-blue-600">
                              {idea.score}
                            </div>
                            <div className="text-xs text-gray-500">Score</div>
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

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{idea.timeAgo}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                            <Button size="sm" variant="porter" className="text-white">
                              <MessageSquare className="w-4 h-4" />
                                Contact
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Find Investors Tab - Visible seulement pour startup et company */}
          {((USER_ROLE as UserRole) === "startup" || (USER_ROLE as UserRole) === "company") && (
            <TabsContent value="investors" className="mt-6">
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Investor Network</h3>
                <p className="text-gray-600 mb-6">
                  Connect with investors looking for innovative opportunities
                </p>
              </div>
            </TabsContent>
          )}

          {/* My Submissions Tab - Visible seulement pour startup et company */}
          {((USER_ROLE as UserRole) === "startup" || (USER_ROLE as UserRole) === "company") && (
            <TabsContent value="submissions" className="mt-6">
              <div className="text-center py-12">
                <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Your Submissions</h3>
                <p className="text-gray-600 mb-6">
                  Track your submitted ideas and their performance
                </p>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default InnovationPlatform;