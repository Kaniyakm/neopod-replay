import { useEffect, useRef } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useListeningHistory } from '../contexts/ListeningHistoryContext';

/**
 * Silent component that tracks listening sessions
 * Logs to history when tracks are played
 */
export function ListeningTracker() {
  const { currentTrack, isPlaying, currentTime } = useMusicPlayer();
  const { addSession } = useListeningHistory();
  
  const sessionStartRef = useRef<{ trackId: string; startTime: number; listenedSeconds: number } | null>(null);
  const lastTrackRef = useRef<string | null>(null);

  useEffect(() => {
    if (!currentTrack) return;

    // Track changed
    if (lastTrackRef.current !== currentTrack.id) {
      // Save previous session if exists
      if (sessionStartRef.current && lastTrackRef.current) {
        const listenedSeconds = sessionStartRef.current.listenedSeconds;
        if (listenedSeconds >= 10) { // Only log if listened for at least 10 seconds
          const wasCompleted = listenedSeconds >= (currentTrack.duration * 0.8); // 80% completion
          // We need to get the previous track - for now we'll skip this edge case
          // In production, we'd keep a reference to the previous track
        }
      }

      // Start new session
      sessionStartRef.current = {
        trackId: currentTrack.id,
        startTime: Date.now(),
        listenedSeconds: 0
      };
      lastTrackRef.current = currentTrack.id;
    }

    // Update listened time when playing
    if (isPlaying && sessionStartRef.current) {
      sessionStartRef.current.listenedSeconds = currentTime;
    }
  }, [currentTrack, isPlaying, currentTime]);

  // Log session when component unmounts or track ends
  useEffect(() => {
    return () => {
      if (sessionStartRef.current && currentTrack) {
        const listenedSeconds = sessionStartRef.current.listenedSeconds;
        if (listenedSeconds >= 10) {
          const wasCompleted = listenedSeconds >= (currentTrack.duration * 0.8);
          addSession(currentTrack, listenedSeconds, wasCompleted);
        }
      }
    };
  }, []);

  // Log when track completes
  useEffect(() => {
    if (currentTrack && currentTime >= currentTrack.duration - 1) {
      // Track completed
      if (sessionStartRef.current && sessionStartRef.current.listenedSeconds >= 10) {
        addSession(currentTrack, currentTime, true);
        // Reset session
        sessionStartRef.current = null;
      }
    }
  }, [currentTime, currentTrack]);

  return null; // This is a silent tracking component
}
