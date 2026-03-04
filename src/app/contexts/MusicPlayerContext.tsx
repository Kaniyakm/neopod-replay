import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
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
  audioElement: HTMLAudioElement | null;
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
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const playbackIntervalRef = useRef<number | null>(null);

  // Initialize audio element and Web Audio API
  useEffect(() => {
    const audio = new Audio();
    audio.volume = volume;
    audioRef.current = audio;

    // Setup Web Audio API for visualizer
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;

    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyserRef.current = analyser;

    const source = audioContext.createMediaElementSource(audio);
    sourceRef.current = source;
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    return () => {
      audio.pause();
      if (playbackIntervalRef.current) {
        clearInterval(playbackIntervalRef.current);
      }
      audioContext.close();
    };
  }, []);

  // Mock playback progress simulation
  useEffect(() => {
    if (isPlaying && currentTrack) {
      playbackIntervalRef.current = window.setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 1;
          if (next >= currentTrack.duration) {
            // Track ended
            if (repeat === 'one') {
              return 0;
            } else {
              handleNext();
              return 0;
            }
          }
          return next;
        });
      }, 1000);
    } else {
      if (playbackIntervalRef.current) {
        clearInterval(playbackIntervalRef.current);
        playbackIntervalRef.current = null;
      }
    }

    return () => {
      if (playbackIntervalRef.current) {
        clearInterval(playbackIntervalRef.current);
      }
    };
  }, [isPlaying, currentTrack, repeat]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const playTrack = (track: Track) => {
    if (audioRef.current) {
      setCurrentTrack(track);
      setCurrentTime(0);
      setIsPlaying(true);
      
      // Resume audio context if suspended
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
    }
  };

  const togglePlayPause = () => {
    if (!currentTrack) return;

    if (isPlaying) {
      setIsPlaying(false);
    } else {
      // Resume audio context if suspended
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (!currentTrack) return;
    
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    let nextIndex: number;

    if (shuffle) {
      nextIndex = Math.floor(Math.random() * playlist.length);
    } else {
      nextIndex = (currentIndex + 1) % playlist.length;
    }

    playTrack(playlist[nextIndex]);
  };

  const nextTrack = () => {
    handleNext();
  };

  const previousTrack = () => {
    if (!currentTrack) return;

    if (currentTime > 3) {
      // If more than 3 seconds in, restart current track
      seekTo(0);
    } else {
      const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
      const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
      playTrack(playlist[prevIndex]);
    }
  };

  const seekTo = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume);
  };

  const toggleShuffle = () => {
    setShuffle(!shuffle);
  };

  const toggleRepeat = () => {
    const states: ('off' | 'one' | 'all')[] = ['off', 'all', 'one'];
    const currentIndex = states.indexOf(repeat);
    setRepeat(states[(currentIndex + 1) % states.length]);
  };

  const value: MusicPlayerContextType = {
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
    audioElement: audioRef.current,
    analyserNode: analyserRef.current,
  };

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error('useMusicPlayer must be used within MusicPlayerProvider');
  }
  return context;
}