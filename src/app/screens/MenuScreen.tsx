import React from 'react';
import { Music, Radio, Settings, ListMusic, Users, Disc, Clock } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { StatusBar } from '../components/StatusBar';

interface MenuScreenProps {
  selectedIndex: number;
}

export function MenuScreen({ selectedIndex }: MenuScreenProps) {
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  const menuItems = [
    { icon: Music, label: 'Music', subtitle: '25 Songs' },
    { icon: ListMusic, label: 'Playlists', subtitle: '8 Smart Playlists' },
    { icon: Users, label: 'Artists', subtitle: '22 Artists' },
    { icon: Disc, label: 'Albums', subtitle: '25 Albums' },
    { icon: Radio, label: 'Now Playing', subtitle: 'Current Track' },
    { icon: Settings, label: 'Settings', subtitle: 'Preferences' },
  ];

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Status Bar */}
      <StatusBar />
      
      {/* Header */}
      <div className={`px-4 py-3 border-t border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Replay™</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Main Menu</p>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isSelected = index === selectedIndex;
          
          return (
            <div
              key={item.label}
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
                <div className="font-semibold">{item.label}</div>
                <div className={`text-xs ${isSelected ? 'opacity-90' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                  {item.subtitle}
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
        Scroll to navigate • Select to choose
      </div>
    </div>
  );
}