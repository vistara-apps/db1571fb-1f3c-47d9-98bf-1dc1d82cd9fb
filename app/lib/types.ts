export type Mood = 'happy' | 'sad' | 'calm' | 'anxious' | 'energetic' | 'tired';

export type ContentType = 'music' | 'quote' | 'activity';

export interface Content {
  id: string;
  type: ContentType;
  title?: string;
  description?: string;
  text?: string;
  author?: string;
  url?: string;
  instructions?: string;
  moodTags: Mood[];
  upvotes: number;
  downvotes?: number;
}

export interface UserMoodLog {
  fid: string;
  moodState: Mood;
  timestamp: Date;
  associatedContent: string[];
  isShared: boolean;
}

export interface CommunityPlaylist {
  playlistId: string;
  currentMood: Mood;
  contentIds: string[];
  lastUpdated: Date;
  curatorFids: string[];
}
