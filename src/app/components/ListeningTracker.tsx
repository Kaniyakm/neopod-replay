import { useEffect, useRef } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useListeningHistory } from '../contexts/ListeningHistoryContext';
import { Track } from '../data/mockTracks';

/**
 * Silent background component that records listening sessions.
 *
 * Bug fixed: previous implementation never saved the session when the track
 * changed because it bailed out with a TODO comment. Now we keep a ref to the
 * previous track and flush the session on track change or unmount.
 */
export function ListeningTracker() {
  const { currentTrack, isPlaying, currentTime } = useMusicPlayer();
  const { addSession } = useListeningHistory();

  const prevTrackRef = useRef<Track | null>(null);
  const listenedSecondsRef = useRef(0);

  // Track accumulated listening time while playing
  useEffect(() => {
    if (isPlaying) {
      listenedSecondsRef.current = currentTime;
    }
  }, [currentTime, isPlaying]);

  // Flush session when track changes
  useEffect(() => {
    const prev = prevTrackRef.current;

    if (prev && prev.id !== currentTrack?.id) {
      const secs = listenedSecondsRef.current;
      if (secs >= 10) {
        const wasCompleted = secs >= prev.duration * 0.8;
        addSession(prev, secs, wasCompleted);
      }
      listenedSecondsRef.current = 0;
    }

    prevTrackRef.current = currentTrack;
  }, [currentTrack?.id]);

  // Flush session on unmount
  useEffect(() => {
    return () => {
      const track = prevTrackRef.current;
      const secs = listenedSecondsRef.current;
      if (track && secs >= 10) {
        addSession(track, secs, secs >= track.duration * 0.8);
      }
    };
  }, []);

  // Flush session when track naturally completes
  useEffect(() => {
    if (!currentTrack) return;
    if (currentTime >= currentTrack.duration - 1 && listenedSecondsRef.current >= 10) {
      addSession(currentTrack, currentTime, true);
      listenedSecondsRef.current = 0;
    }
  }, [currentTime, currentTrack]);

  return null;
}