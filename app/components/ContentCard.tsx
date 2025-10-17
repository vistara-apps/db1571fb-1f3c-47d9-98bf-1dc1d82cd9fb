'use client';

import { useState } from 'react';
import { Music, Quote, Activity, Share2, Heart, ArrowLeft, SkipForward, ExternalLink } from 'lucide-react';
import type { Content, Mood } from '../lib/types';

interface ContentCardProps {
  content: Content | null;
  mood: Mood;
  onNext: () => void;
  onBack: () => void;
}

export function ContentCard({ content, mood, onNext, onBack }: ContentCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  if (!content) {
    return (
      <div className="text-center py-12">
        <p className="text-muted">Loading content...</p>
      </div>
    );
  }

  const handleSave = () => {
    setIsSaved(!isSaved);
    // TODO: Implement save to local storage or backend
  };

  const handleShare = () => {
    // TODO: Implement Farcaster share via sdk.actions.composeCast
    console.log('Share to Farcaster');
  };

  const getIcon = () => {
    switch (content.type) {
      case 'music':
        return <Music className="w-6 h-6" />;
      case 'quote':
        return <Quote className="w-6 h-6" />;
      case 'activity':
        return <Activity className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted hover:text-fg transition-colors duration-200"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to moods</span>
      </button>

      <div className="mood-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
              {getIcon()}
            </div>
            <div>
              <p className="text-sm text-muted capitalize">{content.type}</p>
              <p className="text-lg font-semibold text-fg">
                {content.type === 'quote' ? 'Inspirational Quote' : content.title}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted">
            <Heart className="w-4 h-4" />
            <span className="text-sm">{content.upvotes}</span>
          </div>
        </div>

        {content.type === 'music' && (
          <div className="space-y-4">
            <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
              <Music className="w-16 h-16 text-accent" />
            </div>
            <p className="text-muted">{content.description}</p>
            {content.url && (
              <a
                href={content.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-accent hover:text-primary transition-colors duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Listen on Spotify</span>
              </a>
            )}
          </div>
        )}

        {content.type === 'quote' && (
          <div className="space-y-4">
            <blockquote className="text-xl text-fg italic leading-relaxed">
              "{content.text}"
            </blockquote>
            {content.author && (
              <p className="text-muted text-right">— {content.author}</p>
            )}
          </div>
        )}

        {content.type === 'activity' && (
          <div className="space-y-4">
            <p className="text-muted">{content.description}</p>
            {content.instructions && (
              <div className="bg-surface/50 rounded-lg p-4">
                <p className="text-sm text-fg whitespace-pre-line">{content.instructions}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3 pt-4 border-t border-white/10">
          <button
            onClick={handleSave}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              isSaved
                ? 'bg-accent text-white'
                : 'bg-surface text-fg hover:bg-surface/80'
            }`}
          >
            <Heart className={`w-5 h-5 mx-auto ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-3 px-4 rounded-lg bg-surface text-fg hover:bg-surface/80 font-medium transition-all duration-200"
          >
            <Share2 className="w-5 h-5 mx-auto" />
          </button>
          <button
            onClick={onNext}
            className="flex-1 py-3 px-4 rounded-lg bg-accent text-white hover:bg-primary font-medium transition-all duration-200"
          >
            <SkipForward className="w-5 h-5 mx-auto" />
          </button>
        </div>
      </div>
    </div>
  );
}
