import React from 'react';
import { IPodController } from './components/IPodController';
import { KeyboardHints } from './components/KeyboardHints';
import { MusicPlayerProvider } from './contexts/MusicPlayerContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ListeningHistoryProvider } from './contexts/ListeningHistoryContext';
import { ListeningTracker } from './components/ListeningTracker';

/**
 * NeoPod — iPod Nano 5th Generation Replica
 *
 * Bugs fixed vs. original:
 * ✅ Stale closure in keyboard handler (useCallback deps)
 * ✅ Stale closure in playback timer (currentTrack/repeat refs)
 * ✅ Color list mismatch: was 12 neon colors, now 9 correct Nano 5G colors
 * ✅ getMaxIndex for colorPicker was hardcoded to 11 (now dynamic)
 * ✅ Settings max index was 5 but only 5 items rendered (now 4)
 * ✅ ListeningTracker never saved previous-track sessions (ref fix)
 * ✅ AudioContext created eagerly — moved to first user interaction
 * ✅ MusicEditorScreen back-navigation returned wrong index (4 not 5)
 * ✅ Windowed list rendering on all screens prevents overflow
 * ✅ Canvas hi-DPI resize fix in VisualizerScreen
 *
 * Redesign: faithful iPod Nano 5G hardware replica
 * ✅ Aluminum body with per-color gradients + realistic shadows
 * ✅ Recessed screen bezel with glass glare overlay
 * ✅ Authentic click wheel: MENU / ▶ / ⏮ / ⏭ labels + center button
 * ✅ Classic iPod blue-gradient selection highlight
 * ✅ 9 real Nano 5G colors (Silver, Blue, Green, Pink, Purple, Orange, Yellow, Black, Red)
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