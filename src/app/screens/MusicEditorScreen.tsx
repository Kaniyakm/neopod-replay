import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { Music, Clock, User, Info } from 'lucide-react';

interface MusicEditorScreenProps {
  selectedIndex: number;
}

export function MusicEditorScreen({ selectedIndex }: MusicEditorScreenProps) {
  const { theme } = useTheme();
  const { playlist } = useMusicPlayer();
  const isClassic = theme === 'classic';

  const selectedTrack = playlist[selectedIndex];

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Music Library</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>View Track Details</p>
      </div>

      {/* Track Preview Card */}
      {selectedTrack && (
        <div className={`mx-4 my-3 p-4 rounded-xl border ${
          isClassic 
            ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200' 
            : 'bg-gradient-to-br from-slate-700 to-slate-800 border-slate-600'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${
              isClassic ? 'from-blue-400 to-cyan-500' : 'from-cyan-500 to-purple-600'
            } flex items-center justify-center shadow-lg`}>
              <Music className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-base">{selectedTrack.title}</div>
              <div className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
                {selectedTrack.artist}
              </div>
            </div>
          </div>
          
          <div className={`text-xs space-y-2 ${isClassic ? 'text-gray-700' : 'text-gray-300'}`}>
            <div className="flex items-center gap-2">
              <User className="w-3 h-3" />
              <span className="font-semibold">Artist:</span>
              <span>{selectedTrack.artist}</span>
            </div>
            <div className="flex items-center gap-2">
              <Music className="w-3 h-3" />
              <span className="font-semibold">Album:</span>
              <span>{selectedTrack.album}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              <span className="font-semibold">Duration:</span>
              <span>{Math.floor(selectedTrack.duration / 60)}:{String(selectedTrack.duration % 60).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      )}

      {/* Track List */}
      <div className="flex-1 overflow-y-auto">
        {playlist.map((track, index) => {
          const isSelected = index === selectedIndex;
          
          return (
            <div
              key={track.id}
              className={`px-4 py-3 flex items-center gap-3 transition-colors border-b ${
                isClassic ? 'border-gray-100' : 'border-slate-700/50'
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
              {/* Track Number */}
              <div className={`text-xs font-mono w-8 text-center ${
                isSelected ? 'opacity-90' : isClassic ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {index + 1}
              </div>
              
              {/* Track Info */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{track.title}</div>
                <div className={`text-xs truncate ${
                  isSelected ? 'opacity-80' : isClassic ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  {track.artist}
                </div>
              </div>

              {/* Duration */}
              <div className={`text-xs font-mono ${
                isSelected ? 'opacity-80' : isClassic ? 'text-gray-500' : 'text-gray-500'
              }`}>
                {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
              </div>

              {isSelected && (
                <Info className="w-4 h-4" />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`px-4 py-3 border-t ${isClassic ? 'border-gray-200' : 'border-slate-600'}`}>
        <div className={`text-xs text-center ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
          <div className="mb-1">
            {playlist.length} tracks • {Math.floor(playlist.reduce((acc, t) => acc + t.duration, 0) / 60)} min total
          </div>
          <div className="flex items-center justify-center gap-2 opacity-70">
            <Music className="w-3 h-3" />
            <span>Scroll to view track details</span>
          </div>
        </div>
      </div>
    </div>
  );
}
