import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import axios from "axios";
import LogoutButton from "../components/ui/logout-button"


import {
  Brain,
  BarChart3,
  MessageSquare,
  Lightbulb,
  User,
  Mic,
  Handshake
} from "lucide-react";

type UserRole = "investor" | "strategist" |"startup" | null;

const Navigation = () => {
  const location = useLocation();
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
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
      } catch (error) {
        console.error("Failed to fetch user role", error);
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, []);

  if (loading) {
    return <div>Loading navigation...</div>; // or a spinner
  }

  const getNavItems = (role: UserRole) => {
    switch (role) {
      case "investor":
        return [
          { path: "/platform", label: "Find Clients", icon: Handshake },
          { path: "/porter-bot", label: "Porter Bot", icon: MessageSquare },
        ];
      case "startup":
      case "strategist":
        return [
          { path: "/", label: "Submit Idea", icon: Lightbulb },
          { path: "/dashboard", label: "Porter's 5Forces", icon: BarChart3 },
          { path: "/pitch", label: "Pitch Lab", icon: Mic },
          { path: "/porter-bot", label: "Porter Bot", icon: MessageSquare },
          { path: "/platform", label: "Find Investors", icon: Handshake },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems(userRole);

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-porter-blue to-porter-purple rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">PortaLyze</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? "porter" : "ghost"}
                    size="sm"
                    className="flex items-center space-x-2"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <LogoutButton variant="outline" size="sm">
              Logout
            </LogoutButton>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
