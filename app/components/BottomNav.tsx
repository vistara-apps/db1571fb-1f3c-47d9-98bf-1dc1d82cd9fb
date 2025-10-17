'use client';

import { Home, BookOpen, Users, User } from 'lucide-react';

interface BottomNavProps {
  currentView: 'home' | 'journey' | 'community' | 'profile';
  onViewChange: (view: 'home' | 'journey' | 'community' | 'profile') => void;
}

export function BottomNav({ currentView, onViewChange }: BottomNavProps) {
  const navItems = [
    { id: 'home' as const, icon: Home, label: 'Home' },
    { id: 'journey' as const, icon: BookOpen, label: 'Journey' },
    { id: 'community' as const, icon: Users, label: 'Community' },
    { id: 'profile' as const, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-white/10 z-50">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
                  isActive ? 'text-accent' : 'text-muted hover:text-fg'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
