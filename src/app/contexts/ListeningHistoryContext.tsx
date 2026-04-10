import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track } from '../data/mockTracks';

export interface PlaySession {
  id: string;
  trackId: string;
  trackTitle: string;
  artist: string;
  timestamp: Date;
  duration: number;
  completed: boolean;
}

export interface DailyStats {
  date: string;
  totalListeningTime: number;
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

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSessions(
          parsed.map((s: any) => ({ ...s, timestamp: new Date(s.timestamp) }))
        );
      }
    } catch (e) {
      console.error('Failed to load listening history:', e);
    }
  }, []);

  useEffect(() => {
    if (sessions.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
      } catch (e) {
        console.error('Failed to save listening history:', e);
      }
    }
  }, [sessions]);

  const addSession = (track: Track, duration: number, completed: boolean) => {
    if (duration < 10) return; // ignore very short listens
    const session: PlaySession = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
      trackId: track.id,
      trackTitle: track.title,
      artist: track.artist,
      timestamp: new Date(),
      duration,
      completed,
    };
    setSessions(prev => [session, ...prev].slice(0, 1000));
  };

  const getDailyStats = (date: Date): DailyStats | null => {
    const dateStr = date.toISOString().split('T')[0];
    const day = sessions.filter(
      s => new Date(s.timestamp).toISOString().split('T')[0] === dateStr
    );
    if (day.length === 0) return null;

    const totalListeningTime = Math.round(day.reduce((sum, s) => sum + s.duration, 0) / 60);
    const counts: Record<string, number> = {};
    day.forEach(s => { counts[s.trackTitle] = (counts[s.trackTitle] ?? 0) + 1; });
    const topTrack = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';
    const mood: DailyStats['mood'] =
      day.length > 10 ? 'energetic' : totalListeningTime > 120 ? 'chill' : day.length < 5 ? 'nostalgic' : 'mixed';

    return { date: dateStr, totalListeningTime, tracksPlayed: day.length, topTrack, mood };
  };

  const getOnThisDay = (): PlaySession[] => {
    const today = new Date();
    return sessions
      .filter(s => {
        const d = new Date(s.timestamp);
        return (
          d.getMonth() === today.getMonth() &&
          d.getDate() === today.getDate() &&
          d.getFullYear() < today.getFullYear()
        );
      })
      .slice(0, 10);
  };

  const getTopTracks = (limit = 10) => {
    const map: Record<string, { artist: string; count: number }> = {};
    sessions.forEach(s => {
      if (!map[s.trackTitle]) map[s.trackTitle] = { artist: s.artist, count: 0 };
      map[s.trackTitle].count++;
    });
    return Object.entries(map)
      .map(([trackTitle, { artist, count }]) => ({ trackTitle, artist, playCount: count }))
      .sort((a, b) => b.playCount - a.playCount)
      .slice(0, limit);
  };

  const getTotalListeningTime = () =>
    Math.round(sessions.reduce((sum, s) => sum + s.duration, 0) / 60);

  const getRecentSessions = (limit = 20) => sessions.slice(0, limit);

  return (
    <ListeningHistoryContext.Provider
      value={{
        sessions,
        addSession,
        getDailyStats,
        getOnThisDay,
        getTopTracks,
        getTotalListeningTime,
        getRecentSessions,
      }}
    >
      {children}
    </ListeningHistoryContext.Provider>
  );
}

export function useListeningHistory() {
  const context = useContext(ListeningHistoryContext);
  if (!context) throw new Error('useListeningHistory must be used within ListeningHistoryProvider');
  return context;
}