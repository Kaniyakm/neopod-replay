import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { generateSmartPlaylists, SmartPlaylist } from '../data/smartPlaylists';
import { Sparkles, Play } from 'lucide-react';

interface SmartPlaylistsScreenProps {
  selectedIndex: number;
  onSelectPlaylist?: (playlist: SmartPlaylist) => void;
}

export function SmartPlaylistsScreen({ selectedIndex, onSelectPlaylist }: SmartPlaylistsScreenProps) {
  const { theme } = useTheme();
  const { playlist } = useMusicPlayer();
  const isClassic = theme === 'classic';

  const smartPlaylists = generateSmartPlaylists(playlist);

  const handlePlaylistSelect = (pl: SmartPlaylist) => {
    if (onSelectPlaylist) {
      onSelectPlaylist(pl);
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'energetic':
        return isClassic ? 'bg-red-50 border-red-200' : 'bg-red-900/20 border-red-700';
      case 'chill':
        return isClassic ? 'bg-blue-50 border-blue-200' : 'bg-blue-900/20 border-blue-700';
      case 'nostalgic':
        return isClassic ? 'bg-purple-50 border-purple-200' : 'bg-purple-900/20 border-purple-700';
      case 'party':
        return isClassic ? 'bg-pink-50 border-pink-200' : 'bg-pink-900/20 border-pink-700';
      default:
        return isClassic ? 'bg-gray-50 border-gray-200' : 'bg-slate-700/50 border-slate-600';
    }
  };

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Smart Playlists
        </h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>AI Nostalgia Engine</p>
      </div>

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {smartPlaylists.map((pl, index) => {
          const isSelected = index === selectedIndex;
          
          return (
            <div
              key={pl.id}
              className={`rounded-lg p-3 border transition-all ${getMoodColor(pl.mood)} ${
                isSelected 
                  ? 'ring-2 ring-blue-500 scale-[1.02]' 
                  : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{pl.emoji}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold truncate">{pl.name}</h3>
                  <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-400'} mb-2`}>
                    {pl.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`px-2 py-1 rounded-full ${isClassic ? 'bg-white/50' : 'bg-black/20'}`}>
                      {pl.tracks.length} tracks
                    </span>
                    {pl.era && (
                      <span className={`px-2 py-1 rounded-full ${isClassic ? 'bg-white/50' : 'bg-black/20'}`}>
                        {pl.era}
                      </span>
                    )}
                    <span className={`px-2 py-1 rounded-full ${isClassic ? 'bg-white/50' : 'bg-black/20'} capitalize`}>
                      {pl.mood}
                    </span>
                  </div>
                </div>
                {isSelected && (
                  <Play className="w-5 h-5 flex-shrink-0" />
                )}
              </div>
              
              {/* Track Preview */}
              {pl.tracks.length > 0 && (
                <div className={`mt-3 pt-3 border-t ${isClassic ? 'border-gray-200' : 'border-gray-700'} space-y-1`}>
                  {pl.tracks.slice(0, 3).map((track, idx) => (
                    <div key={track.id} className="flex items-center gap-2 text-xs">
                      <span className={`w-5 ${isClassic ? 'text-gray-500' : 'text-gray-500'}`}>
                        {idx + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-medium">{track.title}</div>
                        <div className={`truncate ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
                          {track.artist}
                        </div>
                      </div>
                    </div>
                  ))}
                  {pl.tracks.length > 3 && (
                    <div className={`text-xs ${isClassic ? 'text-gray-500' : 'text-gray-500'} pl-7`}>
                      +{pl.tracks.length - 3} more tracks
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
        {smartPlaylists.length} playlists • Select to play
      </div>
    </div>
  );
}
