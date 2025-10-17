'use client';

import { Calendar, TrendingUp } from 'lucide-react';

export function MoodJourney() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-fg">Your Mood Journey</h2>
        <p className="text-muted">Track your emotional patterns over time</p>
      </div>

      <div className="mood-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-lg font-semibold text-fg">7-Day Streak</p>
            <p className="text-sm text-muted">Keep logging your moods!</p>
          </div>
        </div>
      </div>

      <div className="mood-card p-6 space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-fg">Recent Logs</h3>
        </div>
        <div className="space-y-3">
          {[
            { date: 'Today', mood: 'Calm', time: '2:30 PM' },
            { date: 'Yesterday', mood: 'Happy', time: '10:15 AM' },
            { date: '2 days ago', mood: 'Energetic', time: '8:45 AM' },
          ].map((log, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-surface/50 rounded-lg"
            >
              <div>
                <p className="text-fg font-medium">{log.mood}</p>
                <p className="text-sm text-muted">{log.date}</p>
              </div>
              <p className="text-sm text-muted">{log.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
