import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track } from '../data/mockTracks';

export interface PlaySession {
  id: string;
  trackId: string;
  trackTitle: string;
  artist: string;
  timestamp: Date;
  duration: number; // seconds listened
  completed: boolean; // whether track was finished
}

export interface DailyStats {
  date: string; // YYYY-MM-DD
  totalListeningTime: number; // minutes
  tracksPlayed: number;
  topTrack: string;
  mood: 'energetic' | 'chill' | 'nostalgic' | 'mixed';
}

interface ListeningHistoryContextType {
  sessions: PlaySession[];
  addSession: (track: Track, duration: number, completed: boolean) => void;
  getDailyStats: (date: Date) => DailyStats | null;
  getOnThisDay: () => PlaySession[];
  getTopTracks: (limit?: number) => { trackTitle: string; artist: string; playCount: number }[];
  getTotalListeningTime: () => number;
  getRecentSessions: (limit?: number) => PlaySession[];
}

const ListeningHistoryContext = createContext<ListeningHistoryContextType | null>(null);

const STORAGE_KEY = 'replay_listening_history';

export function ListeningHistoryProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<PlaySession[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert timestamp strings back to Date objects
        const sessionsWithDates = parsed.map((s: any) => ({
          ...s,
          timestamp: new Date(s.timestamp)
        }));
        setSessions(sessionsWithDates);
      } catch (e) {
        console.error('Failed to load listening history:', e);
      }
    }
  }, []);

  // Save to localStorage whenever sessions change
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    }
  }, [sessions]);

  const addSession = (track: Track, duration: number, completed: boolean) => {
    const session: PlaySession = {
      id: `${Date.now()}_${Math.random()}`,
      trackId: track.id,
      trackTitle: track.title,
      artist: track.artist,
      timestamp: new Date(),
      duration,
      completed
    };

    setSessions(prev => [session, ...prev].slice(0, 1000)); // Keep last 1000 sessions
  };

  const getDailyStats = (date: Date): DailyStats | null => {
    const dateStr = date.toISOString().split('T')[0];
    const daySessions = sessions.filter(s => {
      const sessionDate = new Date(s.timestamp).toISOString().split('T')[0];
      return sessionDate === dateStr;
    });

    if (daySessions.length === 0) return null;

    const totalListeningTime = daySessions.reduce((sum, s) => sum + s.duration, 0) / 60;
    
    // Find top track
    const trackCounts: { [key: string]: number } = {};
    daySessions.forEach(s => {
      trackCounts[s.trackTitle] = (trackCounts[s.trackTitle] || 0) + 1;
    });
    const topTrack = Object.entries(trackCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

    // Determine mood based on listening patterns
    let mood: 'energetic' | 'chill' | 'nostalgic' | 'mixed' = 'mixed';
    if (daySessions.length > 10) mood = 'energetic';
    else if (totalListeningTime > 120) mood = 'chill';
    else if (daySessions.length < 5) mood = 'nostalgic';

    return {
      date: dateStr,
      totalListeningTime: Math.round(totalListeningTime),
      tracksPlayed: daySessions.length,
      topTrack,
      mood
    };
  };

  const getOnThisDay = (): PlaySession[] => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();

    return sessions.filter(s => {
      const sessionDate = new Date(s.timestamp);
      return sessionDate.getMonth() === currentMonth && 
             sessionDate.getDate() === currentDay &&
             sessionDate.getFullYear() < today.getFullYear();
    }).slice(0, 10);
  };

  const getTopTracks = (limit = 10) => {
    const trackCounts: { [key: string]: { artist: string; count: number } } = {};
    
    sessions.forEach(s => {
      if (!trackCounts[s.trackTitle]) {
        trackCounts[s.trackTitle] = { artist: s.artist, count: 0 };
      }
      trackCounts[s.trackTitle].count++;
    });

    return Object.entries(trackCounts)
      .map(([trackTitle, data]) => ({
        trackTitle,
        artist: data.artist,
        playCount: data.count
      }))
      .sort((a, b) => b.playCount - a.playCount)
      .slice(0, limit);
  };

  const getTotalListeningTime = (): number => {
    return Math.round(sessions.reduce((sum, s) => sum + s.duration, 0) / 60);
  };

  const getRecentSessions = (limit = 20): PlaySession[] => {
    return sessions.slice(0, limit);
  };

  return (
    <ListeningHistoryContext.Provider
      value={{
        sessions,
        addSession,
        getDailyStats,
        getOnThisDay,
        getTopTracks,
        getTotalListeningTime,
        getRecentSessions
      }}
    >
      {children}
    </ListeningHistoryContext.Provider>
  );
}

export function useListeningHistory() {
  const context = useContext(ListeningHistoryContext);
  if (!context) {
    throw new Error('useListeningHistory must be used within ListeningHistoryProvider');
  }
  return context;
}
