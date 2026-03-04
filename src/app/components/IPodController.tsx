import React, { useState, useEffect } from 'react';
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
import { smartPlaylists } from '../data/smartPlaylists';

type Screen = 'splash' | 'menu' | 'music' | 'playlists' | 'artists' | 'albums' | 'visualizer' | 'nowPlaying' | 'timeCapsule' | 'settings' | 'colorPicker' | 'musicEditor';

export function IPodController() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { playTrack, playlist, toggleShuffle, toggleRepeat } = useMusicPlayer();
  const { toggleTheme, setDeviceColor } = useTheme();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          handleScroll('up');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          handleScroll('down');
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          handleSelect();
          break;
        case 'Escape':
        case 'Backspace':
        case 'm':
        case 'M':
          e.preventDefault();
          handleMenu();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScreen, selectedIndex]);

  // Get max index based on current screen
  const getMaxIndex = () => {
    const uniqueArtists = Array.from(new Set(playlist.map(track => track.artist)));
    const uniqueAlbums = Array.from(new Set(playlist.map(track => track.album)));
    
    switch (currentScreen) {
      case 'menu': return 5; // 6 menu items (Music, Playlists, Artists, Albums, Now Playing, Settings)
      case 'music': return playlist.length - 1;
      case 'playlists': return smartPlaylists.length - 1;
      case 'artists': return uniqueArtists.length - 1;
      case 'albums': return uniqueAlbums.length - 1;
      case 'settings': return 5; // 6 settings items (theme, color, shuffle, repeat, volume, library)
      case 'colorPicker': return 11; // 12 color options (all neon + classic colors)
      case 'musicEditor': return playlist.length - 1;
      default: return 0;
    }
  };

  const handleScroll = (direction: 'up' | 'down') => {
    // Skip splash screen on any interaction
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      return;
    }

    const maxIndex = getMaxIndex();
    
    if (direction === 'down') {
      setSelectedIndex(prev => (prev + 1) % (maxIndex + 1));
    } else {
      setSelectedIndex(prev => prev === 0 ? maxIndex : prev - 1);
    }
  };

  const handleSelect = () => {
    // Skip splash screen on any interaction
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      return;
    }

    if (currentScreen === 'menu') {
      // Navigate to selected menu item
      const screens: Screen[] = ['music', 'playlists', 'artists', 'albums', 'nowPlaying', 'settings'];
      setCurrentScreen(screens[selectedIndex]);
      setSelectedIndex(0);
    } else if (currentScreen === 'music') {
      // Play selected track
      playTrack(playlist[selectedIndex]);
      setCurrentScreen('nowPlaying');
    } else if (currentScreen === 'settings') {
      // Handle settings selection
      const actions = ['theme', 'color', 'shuffle', 'repeat', 'volume', 'library'];
      const action = actions[selectedIndex];
      
      switch (action) {
        case 'theme':
          toggleTheme();
          break;
        case 'color':
          setCurrentScreen('colorPicker');
          setSelectedIndex(0);
          break;
        case 'shuffle':
          toggleShuffle();
          break;
        case 'repeat':
          toggleRepeat();
          break;
        case 'library':
          setCurrentScreen('musicEditor');
          setSelectedIndex(0);
          break;
      }
    } else if (currentScreen === 'colorPicker') {
      // Handle color selection
      const colors: DeviceColor[] = [
        'turquoise', 'rose gold', 'pink', 'orange', 'neon-blue', 'neon-purple', 
        'iridescent', 'holographic', 'metallic-silver', 'metallic-gold', 'silver', 'black'
      ];
      setDeviceColor(colors[selectedIndex]);
      setCurrentScreen('settings');
      setSelectedIndex(1); // Return to Device Color setting
    }
  };

  const handleMenu = () => {
    // Skip splash screen on any interaction
    if (currentScreen === 'splash') {
      setCurrentScreen('menu');
      return;
    }

    if (currentScreen === 'menu') {
      // Already at menu, do nothing
      return;
    }
    
    // Handle back navigation from color picker to settings
    if (currentScreen === 'colorPicker') {
      setCurrentScreen('settings');
      setSelectedIndex(1); // Return to Device Color setting
      return;
    }
    
    // Handle back navigation from music editor to settings
    if (currentScreen === 'musicEditor') {
      setCurrentScreen('settings');
      setSelectedIndex(5); // Return to Music Library setting
      return;
    }
    
    // Return to menu
    setCurrentScreen('menu');
    setSelectedIndex(0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen('menu')} />;
      case 'menu':
        return <MenuScreen selectedIndex={selectedIndex} />;
      case 'music':
        return <MusicLibraryScreen selectedIndex={selectedIndex} />;
      case 'playlists':
        return <PlaylistsScreen selectedIndex={selectedIndex} />;
      case 'artists':
        return <ArtistsScreen selectedIndex={selectedIndex} />;
      case 'albums':
        return <AlbumsScreen selectedIndex={selectedIndex} />;
      case 'visualizer':
        return <VisualizerScreen />;
      case 'nowPlaying':
        return <NowPlayingScreen />;
      case 'timeCapsule':
        return <TimeCapsuleScreen />;
      case 'settings':
        return <SettingsScreen selectedIndex={selectedIndex} />;
      case 'colorPicker':
        return <ColorPickerScreen selectedIndex={selectedIndex} />;
      case 'musicEditor':
        return <MusicEditorScreen selectedIndex={selectedIndex} />;
      default:
        return <MenuScreen selectedIndex={selectedIndex} />;
    }
  };

  return (
    <iPodDevice 
      onScroll={handleScroll}
      onSelect={handleSelect}
      onMenu={handleMenu}
    >
      {renderScreen()}
    </iPodDevice>
  );
}