import React from 'react';
import { ListMusic, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { StatusBar } from '../components/StatusBar';
import { smartPlaylists } from '../data/smartPlaylists';

interface PlaylistsScreenProps {
  selectedIndex: number;
}

export function PlaylistsScreen({ selectedIndex }: PlaylistsScreenProps) {
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Status Bar */}
      <StatusBar />
      
      {/* Header */}
      <div className={`px-4 py-3 border-t border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <div className="flex items-center gap-2">
          <ListMusic className="w-4 h-4" />
          <h1 className="text-lg font-bold">Playlists</h1>
        </div>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Smart Nostalgia Engine</p>
      </div>

      {/* Playlists List */}
      <div className="flex-1 overflow-y-auto">
        {smartPlaylists.map((playlist, index) => {
          const isSelected = index === selectedIndex;
          
          return (
            <div
              key={playlist.id}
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
              <div className={`p-2 rounded ${isSelected ? 'bg-white/20' : isClassic ? 'bg-blue-100' : 'bg-slate-700'}`}>
                <Sparkles className={`w-4 h-4 ${isSelected ? '' : isClassic ? 'text-blue-600' : 'text-cyan-400'}`} />
              </div>
              <div className="flex-1">
                <div className="font-semibold">{playlist.name}</div>
                <div className={`text-xs ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                  {playlist.description}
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
        AI-Generated Nostalgia Playlists
      </div>
    </div>
  );
}
