import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  Eye,
  MessageSquare,
  Users,
  Clock,
  Zap,
} from "lucide-react";

type UserRole = "investor" | "Idea Owner" |"startup" | null;

const InnovationPlatform = () => {
  const [USER_ROLE, setUserRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("");

  const featuredIdeas = [
    {
      id: 1,
      title: "AI-Powered Personal Fitness Coach",
      description:
        "Mobile app that creates personalized workout plans using computer vision and machine learning.",
      author: "Sarah Chen",
      tags: ["AI", "Fitness", "Mobile App", "Computer Vision"],
      score: "85/100",
      funding: "$500K",
      timeAgo: "2 days ago",
    },
    {
      id: 2,
      title: "Sustainable Packaging Solutions",
      description:
        "Biodegradable packaging made from agricultural waste for e-commerce companies.",
      author: "Michael Rodriguez",
      tags: ["Sustainability", "E-commerce", "Manufacturing", "Green Tech"],
      score: "78/100",
      location: "Austin, TX",
      timeAgo: "1 week ago",
    },
    {
      id: 3,
      title: "Virtual Reality Learning Platform",
      description:
        "Immersive VR education platform for STEM subjects in K-12 schools.",
      author: "Dr. Emily Watson",
      tags: ["VR", "Education", "STEM", "K-12"],
      score: "72/100",
      timeAgo: "3 days ago",
    },
    {
      id: 4,
      title: "Smart Home Energy Optimizer",
      description:
        "IoT system that automatically optimizes home energy consumption and reduces utility costs.",
      author: "Alex Kim",
      tags: ["IoT", "Smart Home", "Energy", "Automation"],
      score: "81/100",
      timeAgo: "5 days ago",
    },
  ];

  useEffect(() => {
    const fetchUserRole = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        window.location.href = "/login";
        return;
      }
      try {
        const meRes = await axios.get("http://127.0.0.1:8000/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserRole(meRes.data.role);
        // Set initial active tab for company/startup
        if (meRes.data.role === "company" || meRes.data.role === "startup") {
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

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!USER_ROLE) {
    return <div>Unable to determine user role.</div>;
  }

  // Tabs for company or startup users
  const availableTabs =
    USER_ROLE === "startup" || USER_ROLE === "Idea Owner"
      ? [
          { value: "investors", label: "Find Investors" },
          { value: "submissions", label: "My Submissions" },
        ]
      : [];

  const getNavItems = (role: UserRole) => {
    switch (role) {
      case "investor":
        return [
          { path: "/platform", label: "Find Clients", icon: Users },
          { path: "/porter-bot", label: "Porter Bot", icon: MessageSquare },
        ];
      case "startup":
      case "Idea Owner":
        return [
          { path: "/", label: "Submit Idea", icon: Zap },
          { path: "/dashboard", label: "Porter's 5 Forces", icon: Filter },
          { path: "/pitch", label: "Pitch Lab", icon: Eye },
          { path: "/porter-bot", label: "Porter Bot", icon: MessageSquare },
          { path: "/platform", label: "Find Investors", icon: Users },
        ];
      default:
        return [];
    }
  };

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
        </div>

        {/* If investor, show ideas grid directly */}
        {USER_ROLE === "investor" && (
          <>
            {/* Search & Filter */}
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

            {/* Ideas Grid */}
            <div className="lg:col-span-3 mb-12">
              <div className="grid md:grid-cols-3 gap-6">
                {featuredIdeas.map((idea) => (
                  <Card
                    key={idea.id}
                    className="hover:shadow-lg transition-shadow"
                  >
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
          </>
        )}

        {/* If company or startup, show tabs */}
        {(USER_ROLE === "Idea Owner" || USER_ROLE === "startup") && (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-2">
              {availableTabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="investors" className="mt-6">
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Investor Network</h3>
                <p className="text-gray-600 mb-6">
                  Connect with investors looking for innovative opportunities
                </p>
              </div>
            </TabsContent>

            <TabsContent value="submissions" className="mt-6">
              <div className="text-center py-12">
                <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Your Submissions</h3>
                <p className="text-gray-600 mb-6">
                  Track your submitted ideas and their performance
                </p>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default InnovationPlatform;
