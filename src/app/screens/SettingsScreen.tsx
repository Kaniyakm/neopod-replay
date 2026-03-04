import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { Palette, Volume2, Shuffle, Repeat, Paintbrush, Music } from 'lucide-react';

interface SettingsScreenProps {
  selectedIndex: number;
}

export function SettingsScreen({ selectedIndex }: SettingsScreenProps) {
  const { theme, toggleTheme, deviceColor } = useTheme();
  const { shuffle, repeat, volume, toggleShuffle, toggleRepeat } = useMusicPlayer();
  const isClassic = theme === 'classic';

  // Format device color for display
  const formatColorName = (color: string) => {
    return color.charAt(0).toUpperCase() + color.slice(1);
  };

  const settings = [
    { 
      icon: Palette, 
      label: 'Theme', 
      value: theme === 'classic' ? 'Classic' : 'Modern',
      action: 'toggle'
    },
    { 
      icon: Paintbrush, 
      label: 'Device Color', 
      value: formatColorName(deviceColor),
      action: 'color'
    },
    { 
      icon: Shuffle, 
      label: 'Shuffle', 
      value: shuffle ? 'On' : 'Off',
      action: 'shuffle'
    },
    { 
      icon: Repeat, 
      label: 'Repeat', 
      value: repeat === 'off' ? 'Off' : repeat === 'all' ? 'All' : 'One',
      action: 'repeat'
    },
    { 
      icon: Volume2, 
      label: 'Volume', 
      value: `${Math.round(volume * 100)}%`,
      action: 'volume'
    },
    { 
      icon: Music, 
      label: 'Music Library', 
      value: 'Manage Tracks',
      action: 'library'
    },
  ];

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Settings</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Preferences</p>
      </div>

      {/* Settings Items */}
      <div className="flex-1 overflow-y-auto">
        {settings.map((setting, index) => {
          const Icon = setting.icon;
          const isSelected = index === selectedIndex;
          
          return (
            <div
              key={setting.label}
              className={`px-4 py-3 flex items-center gap-3 transition-colors ${
                isSelected 
                  ? isClassic 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-cyan-500 text-black'
                  : isClassic
                    ? 'hover:bg-gray-100'
                    : 'hover:bg-slate-700/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isSelected ? '' : isClassic ? 'text-blue-600' : 'text-cyan-400'}`} />
              <div className="flex-1">
                <div className="font-semibold">{setting.label}</div>
              </div>
              <div className={`text-sm font-mono ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                {setting.value}
              </div>
              {isSelected && (
                <div className="text-xl">›</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info Section */}
      <div className={`px-4 py-3 border-t ${isClassic ? 'border-gray-200' : 'border-slate-600'}`}>
        <div className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-400'} space-y-1`}>
          <div className="flex justify-between">
            <span>Version:</span>
            <span className="font-mono">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Build:</span>
            <span className="font-mono">2026.03.03</span>
          </div>
          <div className="flex justify-between">
            <span>Storage:</span>
            <span className="font-mono">25 tracks</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
        Select to modify
      </div>
    </div>
  );
}