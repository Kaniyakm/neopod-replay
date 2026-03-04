import React from 'react';
import { IPodController } from './components/IPodController';
import { KeyboardHints } from './components/KeyboardHints';
import { MusicPlayerProvider } from './contexts/MusicPlayerContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ListeningHistoryProvider } from './contexts/ListeningHistoryContext';
import { ListeningTracker } from './components/ListeningTracker';

/**
 * Replay™ / NeoPod - Digital iPod Nano Replica
 * 
 * Features Implemented (MVP):
 * ✅ Functional Scroll Wheel with Angular Rotation Math (Math.atan2)
 * ✅ Mock Music Engine with 25 Preloaded Demo Tracks
 * ✅ Now Playing View with Album Art & Playback Tracking
 * ✅ Nostalgia Mode UI with Classic and Modern Themes
 * ✅ Device Color Customization (12 Neo-Futuristic Colors)
 * ✅ Visualizer Mode powered by Web Audio API
 * ✅ Responsive Design for Mobile and Desktop
 * ✅ Keyboard Shortcuts (Arrow Keys, Enter, Escape)
 * ✅ Play/Pause, Next/Previous Track Controls
 * ✅ Shuffle and Repeat Modes
 * ✅ Volume Display
 * ✅ Battery and Time Status Bar
 * ✅ Smooth Screen Transitions
 * ✅ Auto-scroll in Track Lists
 * ✅ Smart Nostalgia Engine with 8 AI-Generated Playlists
 * ✅ Time Capsule Mode with Listening History Tracking
 * ✅ Enhanced Track Metadata with Mood Classification
 * 
 * Technical Highlights:
 * - Angular rotation detection using Math.atan2() for authentic scroll wheel
 * - Web Audio API integration for visualizer
 * - Mock playback simulation with 1-second intervals
 * - Context-based state management
 * - Theme switching between Classic and Modern modes
 * - Modular component architecture with extracted IPodController
 * - 60 FPS animations with CSS transitions
 */

export default function App() {
  return (
    <ThemeProvider>
      <MusicPlayerProvider>
        <ListeningHistoryProvider>
          <IPodController />
          <KeyboardHints />
          <ListeningTracker />
        </ListeningHistoryProvider>
      </MusicPlayerProvider>
    </ThemeProvider>
  );
}