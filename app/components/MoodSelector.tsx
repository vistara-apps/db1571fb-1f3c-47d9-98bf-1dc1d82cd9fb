'use client';

import { useState } from 'react';
import { Smile, Frown, Zap, Heart, Cloud, Coffee } from 'lucide-react';
import type { Mood } from '../lib/types';

interface MoodSelectorProps {
  onMoodSelect: (mood: Mood) => void;
}

const moods: Array<{ id: Mood; label: string; icon: typeof Smile; color: string }> = [
  { id: 'happy', label: 'Happy', icon: Smile, color: '#ffd93d' },
  { id: 'sad', label: 'Sad', icon: Frown, color: '#6bcf7f' },
  { id: 'calm', label: 'Calm', icon: Cloud, color: '#a8e6cf' },
  { id: 'anxious', label: 'Anxious', icon: Zap, color: '#ff6b9d' },
  { id: 'energetic', label: 'Energetic', icon: Heart, color: '#c44569' },
  { id: 'tired', label: 'Tired', icon: Coffee, color: '#4d9de0' },
];

export function MoodSelector({ onMoodSelect }: MoodSelectorProps) {
  const [hoveredMood, setHoveredMood] = useState<Mood | null>(null);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="gradient-circle w-48 h-48 mx-auto flex items-center justify-center">
          <div className="w-44 h-44 rounded-full bg-surface flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-muted mb-2">How are you feeling?</p>
              <p className="text-2xl font-bold text-fg">
                {hoveredMood ? moods.find(m => m.id === hoveredMood)?.label : 'Select'}
              </p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-fg mb-2">What's your mood?</h2>
          <p className="text-muted">Select how you're feeling right now</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {moods.map((mood) => {
          const Icon = mood.icon;
          return (
            <button
              key={mood.id}
              onClick={() => onMoodSelect(mood.id)}
              onMouseEnter={() => setHoveredMood(mood.id)}
              onMouseLeave={() => setHoveredMood(null)}
              className="mood-card p-6 flex flex-col items-center gap-3 transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                borderLeft: hoveredMood === mood.id ? `4px solid ${mood.color}` : '4px solid transparent',
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${mood.color}20` }}
              >
                <Icon className="w-8 h-8" style={{ color: mood.color }} />
              </div>
              <span className="text-fg font-medium">{mood.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
