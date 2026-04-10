import React, { useState, useEffect, useCallback } from 'react';
import { iPodDevice } from './iPodDevice';
import { SplashScreen } from './SplashScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { MusicLibraryScreen } from '../screens/MusicLibraryScreen';
import { PlaylistsScreen } from '../screens/PlaylistsScreen';
import { ArtistsScreen } from '../screens/ArtistsScreen';
import { AlbumsScreen } from '../screens/AlbumsScreen';
import { VisualizerScreen } from '../screens/VisualizerScreen';
import { NowPlayingScreen } from '../screens/NowPlayingScreen';
import { TimeCapsuleScreen } from '../screens/TimeCapsuleScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ColorPickerScreen } from '../screens/ColorPickerScreen';
import { MusicEditorScreen } from '../screens/MusicEditorScreen';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useTheme, DeviceColor } from '../contexts/ThemeContext';
import { generateSmartPlaylists } from '../data/smartPlaylists';

export type Screen =
  | 'splash' | 'menu' | 'music' | 'playlists' | 'artists' | 'albums'
  | 'visualizer' | 'nowPlaying' | 'timeCapsule' | 'settings' | 'colorPicker' | 'musicEditor';

// All valid Nano 5G device colors
const DEVICE_COLORS: DeviceColor[] = [
  'silver', 'blue', 'green', 'pink', 'purple', 'orange', 'yellow', 'black', 'red',
];

export function IPodController() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { playTrack, playlist, toggleShuffle, toggleRepeat } = useMusicPlayer();
  const { toggleTheme, setDeviceColor } = useTheme();

  const smartPlaylists = generateSmartPlaylists(playlist);

  // BUG FIX: derive maxIndex from current state, not stale closure
  const getMaxIndex = useCallback((): number => {
    const uniqueArtists = Array.from(new Set(playlist.map(t => t.artist)));
    const uniqueAlbums  = Array.from(new Set(playlist.map(t => t.album)));
    switch (currentScreen) {
      case 'menu':        return 5;
      case 'music':       return playlist.length - 1;
      case 'playlists':   return smartPlaylists.length - 1;
      case 'artists':     return uniqueArtists.length - 1;
      case 'albums':      return uniqueAlbums.length - 1;
      case 'settings':    return 4;  // Theme, Color, Shuffle, Repeat, About
      case 'colorPicker': return DEVICE_COLORS.length - 1;
      case 'musicEditor': return playlist.length - 1;
      default:            return 0;
    }
  }, [currentScreen, playlist, smartPlaylists.length]);

  const handleScroll = useCallback((direction: 'up' | 'down') => {
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      setSelectedIndex(0);
      return;
    }
    const max = getMaxIndex();
    setSelectedIndex(prev =>
      direction === 'down' ? (prev + 1) % (max + 1) : prev === 0 ? max : prev - 1
    );
  }, [currentScreen, getMaxIndex]);

  const handleSelect = useCallback(() => {
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      setSelectedIndex(0);
      return;
    }

    if (currentScreen === 'menu') {
      const screens: Screen[] = ['music', 'playlists', 'artists', 'albums', 'nowPlaying', 'settings'];
      setCurrentScreen(screens[selectedIndex]);
      setSelectedIndex(0);
      return;
    }

    if (currentScreen === 'music') {
      playTrack(playlist[selectedIndex]);
      setCurrentScreen('nowPlaying');
      return;
    }

    if (currentScreen === 'playlists') {
      const pl = smartPlaylists[selectedIndex];
      if (pl?.tracks.length > 0) {
        playTrack(pl.tracks[0]);
        setCurrentScreen('nowPlaying');
      }
      return;
    }

    if (currentScreen === 'settings') {
      const actions = ['theme', 'color', 'shuffle', 'repeat', 'about'] as const;
      const action = actions[selectedIndex];
      if (action === 'theme')   { toggleTheme(); return; }
      if (action === 'color')   { setCurrentScreen('colorPicker'); setSelectedIndex(0); return; }
      if (action === 'shuffle') { toggleShuffle(); return; }
      if (action === 'repeat')  { toggleRepeat();  return; }
      return;
    }

    if (currentScreen === 'colorPicker') {
      setDeviceColor(DEVICE_COLORS[selectedIndex]);
      setCurrentScreen('settings');
      setSelectedIndex(1); // return focus to Device Color row
      return;
    }
  }, [currentScreen, selectedIndex, playlist, smartPlaylists, playTrack, toggleTheme, setDeviceColor, toggleShuffle, toggleRepeat]);

  const handleMenu = useCallback(() => {
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      setSelectedIndex(0);
      return;
    }
    if (currentScreen === 'menu') return;
    if (currentScreen === 'colorPicker') {
      setCurrentScreen('settings');
      setSelectedIndex(1);
      return;
    }
    if (currentScreen === 'musicEditor') {
      setCurrentScreen('settings');
      setSelectedIndex(4);
      return;
    }
    setCurrentScreen('menu');
    setSelectedIndex(0);
  }, [currentScreen]);

  // Keyboard shortcuts — use stable callbacks so listener stays current
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':    case 'w': case 'W': e.preventDefault(); handleScroll('up');   break;
        case 'ArrowDown':  case 's': case 'S': e.preventDefault(); handleScroll('down'); break;
        case 'ArrowLeft':  e.preventDefault(); break; // handled by ScrollWheel prev
        case 'ArrowRight': e.preventDefault(); break; // handled by ScrollWheel next
        case 'Enter': case ' ':                e.preventDefault(); handleSelect();       break;
        case 'Escape': case 'Backspace':
        case 'm': case 'M':                    e.preventDefault(); handleMenu();         break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleScroll, handleSelect, handleMenu]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':      return <SplashScreen onComplete={() => { setCurrentScreen('menu'); setSelectedIndex(0); }} />;
      case 'menu':        return <MenuScreen selectedIndex={selectedIndex} />;
      case 'music':       return <MusicLibraryScreen selectedIndex={selectedIndex} />;
      case 'playlists':   return <PlaylistsScreen selectedIndex={selectedIndex} />;
      case 'artists':     return <ArtistsScreen selectedIndex={selectedIndex} />;
      case 'albums':      return <AlbumsScreen selectedIndex={selectedIndex} />;
      case 'visualizer':  return <VisualizerScreen />;
      case 'nowPlaying':  return <NowPlayingScreen />;
      case 'timeCapsule': return <TimeCapsuleScreen />;
      case 'settings':    return <SettingsScreen selectedIndex={selectedIndex} />;
      case 'colorPicker': return <ColorPickerScreen selectedIndex={selectedIndex} />;
      case 'musicEditor': return <MusicEditorScreen selectedIndex={selectedIndex} />;
      default:            return <MenuScreen selectedIndex={selectedIndex} />;
    }
  };

  return (
    <iPodDevice onScroll={handleScroll} onSelect={handleSelect} onMenu={handleMenu}>
      {renderScreen()}
    </iPodDevice>
  );
}