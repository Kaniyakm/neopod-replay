import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { formatTime } from '../data/mockTracks';
import { Shuffle, Repeat, Repeat1, Volume2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { AlbumArt } from '../components/AlbumArt';

export function NowPlayingScreen() {
  const { currentTrack, isPlaying, currentTime, shuffle, repeat, volume } = useMusicPlayer();
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  if (!currentTrack) {
    return (
      <div className={`h-full flex items-center justify-center ${isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
        <div className="text-center">
          <p className="text-sm">No track selected</p>
        </div>
      </div>
    );
  }

  const progress = (currentTime / currentTrack.duration) * 100;

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-2 border-b text-xs text-center ${isClassic ? 'border-gray-200 text-gray-600' : 'border-slate-600 text-gray-400'}`}>
        Now Playing
      </div>

      {/* Album Art */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="relative">
          <AlbumArt 
            src={currentTrack.albumArt}
            alt={currentTrack.album}
            className="w-40 h-40 rounded-lg shadow-lg"
          />
          {isPlaying && (
            <div className="absolute inset-0 rounded-lg border-2 border-green-500 animate-pulse" />
          )}
        </div>
      </div>

      {/* Track Info */}
      <div className="px-4 pb-2 text-center">
        <div className="font-bold truncate">{currentTrack.title}</div>
        <div className={`text-sm truncate ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
          {currentTrack.artist}
        </div>
        <div className={`text-xs truncate ${isClassic ? 'text-gray-500' : 'text-gray-500'}`}>
          {currentTrack.album} • {currentTrack.genre}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 pb-2">
        <div className={`h-1 rounded-full overflow-hidden ${isClassic ? 'bg-gray-300' : 'bg-slate-600'}`}>
          <div 
            className={`h-full transition-all ${isClassic ? 'bg-blue-500' : 'bg-cyan-500'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={`flex justify-between text-xs mt-1 ${isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Controls Status */}
      <div className="px-4 pb-3 flex items-center justify-center gap-4">
        <div className={`flex items-center gap-1 text-xs ${shuffle ? isClassic ? 'text-blue-600' : 'text-cyan-400' : isClassic ? 'text-gray-400' : 'text-gray-600'}`}>
          <Shuffle className="w-3 h-3" />
        </div>
        <div className={`flex items-center gap-1 text-xs ${repeat !== 'off' ? isClassic ? 'text-blue-600' : 'text-cyan-400' : isClassic ? 'text-gray-400' : 'text-gray-600'}`}>
          {repeat === 'one' ? <Repeat1 className="w-3 h-3" /> : <Repeat className="w-3 h-3" />}
        </div>
        <div className={`flex items-center gap-1 text-xs ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
          <Volume2 className="w-3 h-3" />
          <span>{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </div>
  );
}