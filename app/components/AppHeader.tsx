'use client';

import { Sparkles } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-white/10">
      <div className="container max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">MoodMixr</h1>
              <p className="text-xs text-muted">Discover your mood</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
