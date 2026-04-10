import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Track, mockTracks } from '../data/mockTracks';

interface MusicPlayerContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  playlist: Track[];
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  analyserNode: AnalyserNode | null;
}

const MusicPlayerContext = createContext<MusicPlayerContextType | null>(null);

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(mockTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<'off' | 'one' | 'all'>('off');
  const [playlist] = useState<Track[]>(mockTracks);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const playbackIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Lazy-init AudioContext on first interaction (avoids autoplay policy errors)
  const ensureAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(ctx.destination);
      audioContextRef.current = ctx;
      analyserRef.current = analyser;
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  }, []);

  const stopPlaybackTimer = useCallback(() => {
    if (playbackIntervalRef.current !== null) {
      clearInterval(playbackIntervalRef.current);
      playbackIntervalRef.current = null;
    }
  }, []);

  // FIX: use refs for currentTrack & repeat inside interval to avoid stale closures
  const currentTrackRef = useRef(currentTrack);
  const repeatRef = useRef(repeat);
  useEffect(() => { currentTrackRef.current = currentTrack; }, [currentTrack]);
  useEffect(() => { repeatRef.current = repeat; }, [repeat]);

  const advanceTrack = useCallback(() => {
    setCurrentTrack(prev => {
      if (!prev) return prev;
      const idx = playlist.findIndex(t => t.id === prev.id);
      const next = shuffle
        ? Math.floor(Math.random() * playlist.length)
        : (idx + 1) % playlist.length;
      return playlist[next];
    });
    setCurrentTime(0);
  }, [playlist, shuffle]);

  const startPlaybackTimer = useCallback(() => {
    stopPlaybackTimer();
    playbackIntervalRef.current = setInterval(() => {
      setCurrentTime(prev => {
        const track = currentTrackRef.current;
        if (!track) return prev;
        const next = prev + 1;
        if (next >= track.duration) {
          if (repeatRef.current === 'one') return 0;
          // Advance to next track
          advanceTrack();
          return 0;
        }
        return next;
      });
    }, 1000);
  }, [stopPlaybackTimer, advanceTrack]);

  // Start/stop timer when isPlaying changes
  useEffect(() => {
    if (isPlaying) {
      startPlaybackTimer();
    } else {
      stopPlaybackTimer();
    }
    return stopPlaybackTimer;
  }, [isPlaying, startPlaybackTimer, stopPlaybackTimer]);

  // Reset time when track changes
  useEffect(() => {
    setCurrentTime(0);
  }, [currentTrack?.id]);

  const playTrack = useCallback((track: Track) => {
    ensureAudioContext();
    setCurrentTrack(track);
    setCurrentTime(0);
    setIsPlaying(true);
  }, [ensureAudioContext]);

  const togglePlayPause = useCallback(() => {
    ensureAudioContext();
    setIsPlaying(prev => !prev);
  }, [ensureAudioContext]);

  const nextTrack = useCallback(() => {
    ensureAudioContext();
    advanceTrack();
    setIsPlaying(true);
  }, [ensureAudioContext, advanceTrack]);

  const previousTrack = useCallback(() => {
    ensureAudioContext();
    setCurrentTime(prev => {
      if (prev > 3) return 0; // restart current track
      return prev;
    });
    setCurrentTrack(prev => {
      if (!prev) return prev;
      if (currentTime > 3) return prev; // handled above
      const idx = playlist.findIndex(t => t.id === prev.id);
      return playlist[idx === 0 ? playlist.length - 1 : idx - 1];
    });
    setIsPlaying(true);
  }, [ensureAudioContext, currentTime, playlist]);

  const seekTo = useCallback((time: number) => setCurrentTime(time), []);
  const setVolume = useCallback((v: number) => setVolumeState(v), []);
  const toggleShuffle = useCallback(() => setShuffle(s => !s), []);
  const toggleRepeat = useCallback(() => {
    const states: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
    setRepeat(r => states[(states.indexOf(r) + 1) % 3]);
  }, []);

  useEffect(() => {
    return () => { stopPlaybackTimer(); audioContextRef.current?.close(); };
  }, []);

  return (
    <MusicPlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        currentTime,
        volume,
        shuffle,
        repeat,
        playlist,
        playTrack,
        togglePlayPause,
        nextTrack,
        previousTrack,
        seekTo,
        setVolume,
        toggleShuffle,
        toggleRepeat,
        analyserNode: analyserRef.current,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) throw new Error('useMusicPlayer must be used within MusicPlayerProvider');
  return context;
}