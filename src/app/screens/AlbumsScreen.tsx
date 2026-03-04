import React from 'react';
import { Disc } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { StatusBar } from '../components/StatusBar';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

interface AlbumsScreenProps {
  selectedIndex: number;
}

export function AlbumsScreen({ selectedIndex }: AlbumsScreenProps) {
  const { theme } = useTheme();
  const { playlist } = useMusicPlayer();
  const isClassic = theme === 'classic';

  // Extract unique albums with their artists and album art
  const albums = Array.from(
    new Map(
      playlist.map(track => [
        track.album,
        { album: track.album, artist: track.artist, albumArt: track.albumArt, year: track.year }
      ])
    ).values()
  ).sort((a, b) => a.album.localeCompare(b.album));

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Status Bar */}
      <StatusBar />
      
      {/* Header */}
      <div className={`px-4 py-3 border-t border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <div className="flex items-center gap-2">
          <Disc className="w-4 h-4" />
          <h1 className="text-lg font-bold">Albums</h1>
        </div>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>{albums.length} Albums</p>
      </div>

      {/* Albums List */}
      <div className="flex-1 overflow-y-auto">
        {albums.map((item, index) => {
          const isSelected = index === selectedIndex;
          const trackCount = playlist.filter(t => t.album === item.album).length;
          
          return (
            <div
              key={item.album}
              className={`px-4 py-3 flex items-center gap-3 transition-colors border-b ${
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
              <img 
                src={item.albumArt} 
                alt={item.album}
                className="w-10 h-10 rounded object-cover"
              />
              <div className="flex-1">
                <div className="font-semibold">{item.album}</div>
                <div className={`text-xs ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                  {item.artist} • {item.year}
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
        Scroll to browse • Select to view album
      </div>
    </div>
  );
}
