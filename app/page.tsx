'use client';

import { useState, useEffect } from 'react';
import { MoodSelector } from './components/MoodSelector';
import { ContentCard } from './components/ContentCard';
import { MoodJourney } from './components/MoodJourney';
import { CommunityPlaylist } from './components/CommunityPlaylist';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import type { Mood, Content } from './lib/types';

export default function Home() {
  const [currentView, setCurrentView] = useState<'home' | 'journey' | 'community' | 'profile'>('home');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [currentContent, setCurrentContent] = useState<Content | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Signal that the frame is ready
    if (typeof window !== 'undefined') {
      setIsReady(true);
    }
  }, []);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    // Fetch content based on mood
    const content = getContentForMood(mood);
    setCurrentContent(content);
  };

  const handleNextContent = () => {
    if (selectedMood) {
      const content = getContentForMood(selectedMood);
      setCurrentContent(content);
    }
  };

  const handleBackToMoodSelector = () => {
    setSelectedMood(null);
    setCurrentContent(null);
  };

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-fg text-lg">Loading MoodMixr...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <AppHeader />
      
      <main className="flex-1 pb-20 overflow-y-auto">
        {currentView === 'home' && (
          <div className="container max-w-6xl mx-auto px-4 py-6">
            {!selectedMood ? (
              <MoodSelector onMoodSelect={handleMoodSelect} />
            ) : (
              <ContentCard
                content={currentContent}
                mood={selectedMood}
                onNext={handleNextContent}
                onBack={handleBackToMoodSelector}
              />
            )}
          </div>
        )}

        {currentView === 'journey' && (
          <div className="container max-w-6xl mx-auto px-4 py-6">
            <MoodJourney />
          </div>
        )}

        {currentView === 'community' && (
          <div className="container max-w-6xl mx-auto px-4 py-6">
            <CommunityPlaylist />
          </div>
        )}

        {currentView === 'profile' && (
          <div className="container max-w-6xl mx-auto px-4 py-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-fg mb-4">Profile</h2>
              <p className="text-muted">Coming soon...</p>
            </div>
          </div>
        )}
      </main>

      <BottomNav currentView={currentView} onViewChange={setCurrentView} />
    </div>
  );
}

// Helper function to get content based on mood
function getContentForMood(mood: Mood): Content {
  const contentDatabase: Record<Mood, Content[]> = {
    happy: [
      {
        id: '1',
        type: 'music',
        title: 'Happy Vibes Playlist',
        description: 'Upbeat tracks to keep your energy high',
        url: 'https://open.spotify.com/playlist/happy',
        moodTags: ['happy'],
        upvotes: 42,
      },
      {
        id: '2',
        type: 'quote',
        text: 'Happiness is not something ready made. It comes from your own actions.',
        author: 'Dalai Lama',
        moodTags: ['happy'],
        upvotes: 38,
      },
    ],
    calm: [
      {
        id: '3',
        type: 'music',
        title: 'Peaceful Moments',
        description: 'Soothing sounds for relaxation',
        url: 'https://open.spotify.com/playlist/calm',
        moodTags: ['calm'],
        upvotes: 56,
      },
      {
        id: '4',
        type: 'activity',
        title: 'Deep Breathing Exercise',
        description: 'Take 5 minutes to center yourself with mindful breathing',
        instructions: '1. Find a comfortable position\n2. Breathe in for 4 counts\n3. Hold for 4 counts\n4. Exhale for 6 counts\n5. Repeat 5 times',
        moodTags: ['calm'],
        upvotes: 67,
      },
    ],
    sad: [
      {
        id: '5',
        type: 'quote',
        text: 'Every storm runs out of rain. Keep going.',
        author: 'Maya Angelou',
        moodTags: ['sad'],
        upvotes: 89,
      },
      {
        id: '6',
        type: 'activity',
        title: 'Gratitude Journal',
        description: 'Write down 3 things you\'re grateful for today',
        instructions: 'Take a moment to reflect on the positive aspects of your life, no matter how small.',
        moodTags: ['sad'],
        upvotes: 72,
      },
    ],
    anxious: [
      {
        id: '7',
        type: 'activity',
        title: '5-4-3-2-1 Grounding',
        description: 'A quick technique to calm anxiety',
        instructions: 'Name:\n5 things you can see\n4 things you can touch\n3 things you can hear\n2 things you can smell\n1 thing you can taste',
        moodTags: ['anxious'],
        upvotes: 94,
      },
      {
        id: '8',
        type: 'music',
        title: 'Anxiety Relief Sounds',
        description: 'Calming frequencies to ease your mind',
        url: 'https://open.spotify.com/playlist/anxiety',
        moodTags: ['anxious'],
        upvotes: 81,
      },
    ],
    energetic: [
      {
        id: '9',
        type: 'music',
        title: 'Power Workout Mix',
        description: 'High-energy tracks to fuel your momentum',
        url: 'https://open.spotify.com/playlist/energetic',
        moodTags: ['energetic'],
        upvotes: 103,
      },
      {
        id: '10',
        type: 'activity',
        title: 'Quick Movement Break',
        description: 'Get your body moving with this 2-minute routine',
        instructions: '1. Jump in place for 30 seconds\n2. Do 10 squats\n3. Stretch your arms overhead\n4. Take 5 deep breaths',
        moodTags: ['energetic'],
        upvotes: 76,
      },
    ],
    tired: [
      {
        id: '11',
        type: 'activity',
        title: 'Power Nap Guide',
        description: 'Optimize your rest with this 15-minute technique',
        instructions: 'Find a quiet space, set a timer for 15 minutes, close your eyes, and focus on your breath.',
        moodTags: ['tired'],
        upvotes: 88,
      },
      {
        id: '12',
        type: 'quote',
        text: 'Rest when you\'re weary. Refresh and renew yourself, your body, your mind, your spirit.',
        author: 'Ralph Marston',
        moodTags: ['tired'],
        upvotes: 65,
      },
    ],
  };

  const contents = contentDatabase[mood] || [];
  return contents[Math.floor(Math.random() * contents.length)];
}
