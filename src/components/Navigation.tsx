import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Brain,
  BarChart3,
  MessageSquare,
  Lightbulb,
  User,
  Mic,
  Handshake
} from 'lucide-react';

type UserRole = 'startup' | 'company' | 'investor';

const Navigation = () => {
  const location = useLocation();

  // 🟩 Modifier ici pour tester les rôles
  const USER_ROLE: UserRole = 'investor'; // 'company' | 'startup' | 'investor'

  // Définir les éléments de navigation selon le rôle
  const navItems = (() => {
    if (USER_ROLE === 'investor') {
      return [
        { path: '/platform', label: 'Find Clients', icon: Handshake },
        { path: '/porter-bot', label: 'Porter Bot', icon: MessageSquare },
        
      ];
    }

    // Pour startup et company
    return [
      { path: '/', label: 'Submit Idea', icon: Lightbulb },
      { path: '/dashboard', label: "Porter's 5Forces", icon: BarChart3 },
      { path: '/pitch', label: 'Pitch Lab', icon: Mic },
      { path: '/porter-bot', label: 'Porter Bot', icon: MessageSquare },
      { path: '/platform', label: 'Find Investors', icon: Handshake },
     
    ];
  })();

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
                    variant={isActive ? 'porter' : 'ghost'}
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
            <Button variant="outline" size="sm">
              <User className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
