import React from 'react';
import { Users } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { StatusBar } from '../components/StatusBar';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

interface ArtistsScreenProps {
  selectedIndex: number;
}

export function ArtistsScreen({ selectedIndex }: ArtistsScreenProps) {
  const { theme } = useTheme();
  const { playlist } = useMusicPlayer();
  const isClassic = theme === 'classic';

  // Extract unique artists from playlist
  const artists = Array.from(new Set(playlist.map(track => track.artist))).sort();

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Status Bar */}
      <StatusBar />
      
      {/* Header */}
      <div className={`px-4 py-3 border-t border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <h1 className="text-lg font-bold">Artists</h1>
        </div>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>{artists.length} Artists</p>
      </div>

      {/* Artists List */}
      <div className="flex-1 overflow-y-auto">
        {artists.map((artist, index) => {
          const isSelected = index === selectedIndex;
          const trackCount = playlist.filter(t => t.artist === artist).length;
          
          return (
            <div
              key={artist}
              className={`px-4 py-3 flex items-center justify-between transition-colors border-b ${
                isClassic ? 'border-gray-100' : 'border-slate-700'
              } ${
                isSelected 
                  ? isClassic 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-cyan-500 text-black'
                  : isClassic
                    ? 'hover:bg-gray-100'
                    : 'hover:bg-slate-700/50'
              }`}
            >
              <div className="flex-1">
                <div className="font-semibold">{artist}</div>
                <div className={`text-xs ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                  {trackCount} {trackCount === 1 ? 'song' : 'songs'}
                </div>
              </div>
              {isSelected && (
                <div className="text-xl">›</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
        Scroll to browse • Select to view songs
      </div>
    </div>
  );
}
