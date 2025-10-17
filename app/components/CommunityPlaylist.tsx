'use client';

import { Users, ThumbsUp, Music } from 'lucide-react';

export function CommunityPlaylist() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-fg">Community Playlists</h2>
        <p className="text-muted">Discover what the community is vibing to</p>
      </div>

      <div className="mood-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-lg font-semibold text-fg">Community Mood Mix</p>
            <p className="text-sm text-muted">Updated daily by the community</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {[
          { title: 'Happy Vibes Collective', mood: 'Happy', votes: 142 },
          { title: 'Calm & Peaceful', mood: 'Calm', votes: 98 },
          { title: 'Energy Boost', mood: 'Energetic', votes: 87 },
        ].map((playlist, index) => (
          <div key={index} className="mood-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-fg font-medium">{playlist.title}</p>
                  <p className="text-sm text-muted">{playlist.mood}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm">{playlist.votes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
