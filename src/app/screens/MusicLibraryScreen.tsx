import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { formatTime } from '../data/mockTracks';
import { useTheme } from '../contexts/ThemeContext';
import { useEffect, useRef } from 'react';
import { AlbumArt } from '../components/AlbumArt';

interface MusicLibraryScreenProps {
  selectedIndex: number;
}

export function MusicLibraryScreen({ selectedIndex }: MusicLibraryScreenProps) {
  const { playlist, currentTrack } = useMusicPlayer();
  const { theme } = useTheme();
  const isClassic = theme === 'classic';
  const selectedRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected item
  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [selectedIndex]);

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Music</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>{playlist.length} Songs</p>
      </div>

      {/* Track List */}
      <div className="flex-1 overflow-y-auto">
        {playlist.map((track, index) => {
          const isSelected = index === selectedIndex;
          const isCurrentTrack = currentTrack?.id === track.id;
          
          return (
            <div
              key={track.id}
              className={`px-4 py-2 flex items-center gap-3 transition-colors ${
                isSelected 
                  ? isClassic 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-cyan-500 text-black'
                  : isClassic
                    ? 'hover:bg-gray-100'
                    : 'hover:bg-slate-700/50'
              }`}
              ref={isSelected ? selectedRef : null}
            >
              <AlbumArt 
                src={track.albumArt}
                alt={track.album}
                className="w-10 h-10 rounded overflow-hidden flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate flex items-center gap-2">
                  {track.title}
                  {isCurrentTrack && (
                    <span className="text-xs">♪</span>
                  )}
                </div>
                <div className={`text-xs truncate ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                  {track.artist} • {track.genre}
                </div>
              </div>
              <div className={`text-xs ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                {formatTime(track.duration)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
        Select to play
      </div>
    </div>
  );
}