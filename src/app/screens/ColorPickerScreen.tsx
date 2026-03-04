import React from 'react';
import { useTheme, DeviceColor } from '../contexts/ThemeContext';
import { Palette } from 'lucide-react';

interface ColorPickerScreenProps {
  selectedIndex: number;
}

export function ColorPickerScreen({ selectedIndex }: ColorPickerScreenProps) {
  const { theme, deviceColor } = useTheme();
  const isClassic = theme === 'classic';

  const colors: { name: DeviceColor; displayName: string; gradient: string; border: string; glow: string }[] = [
    { 
      name: 'turquoise', 
      displayName: 'Turquoise',
      gradient: 'from-cyan-400 to-teal-500',
      border: 'border-cyan-500',
      glow: 'shadow-[0_0_30px_rgba(6,182,212,0.4)]'
    },
    { 
      name: 'rose gold', 
      displayName: 'Rose Gold',
      gradient: 'from-rose-400 via-pink-300 to-amber-200',
      border: 'border-rose-400',
      glow: 'shadow-[0_0_30px_rgba(251,113,133,0.4)]'
    },
    { 
      name: 'pink', 
      displayName: 'Pink',
      gradient: 'from-pink-400 to-fuchsia-500',
      border: 'border-pink-500',
      glow: 'shadow-[0_0_30px_rgba(236,72,153,0.4)]'
    },
    { 
      name: 'orange', 
      displayName: 'Neon Orange',
      gradient: 'from-orange-400 via-amber-500 to-orange-600',
      border: 'border-orange-400',
      glow: 'shadow-[0_0_40px_rgba(251,146,60,0.6),0_0_80px_rgba(251,146,60,0.3)]'
    },
    { 
      name: 'neon-blue', 
      displayName: 'Neon Blue',
      gradient: 'from-blue-400 via-cyan-500 to-blue-600',
      border: 'border-blue-400',
      glow: 'shadow-[0_0_50px_rgba(59,130,246,0.8),0_0_100px_rgba(59,130,246,0.4)]'
    },
    { 
      name: 'neon-purple', 
      displayName: 'Neon Purple',
      gradient: 'from-purple-400 via-violet-500 to-purple-600',
      border: 'border-purple-400',
      glow: 'shadow-[0_0_50px_rgba(168,85,247,0.8),0_0_100px_rgba(168,85,247,0.4)]'
    },
    { 
      name: 'iridescent', 
      displayName: 'Iridescent',
      gradient: 'from-pink-300 via-purple-300 via-blue-300 to-cyan-300',
      border: 'border-purple-300',
      glow: 'shadow-[0_0_60px_rgba(236,72,153,0.4),0_0_100px_rgba(139,92,246,0.3)]'
    },
    { 
      name: 'holographic', 
      displayName: 'Multi-Dimensional Glow',
      gradient: 'from-cyan-200 via-fuchsia-200 via-yellow-200 to-cyan-200',
      border: 'border-fuchsia-300',
      glow: 'shadow-[0_0_60px_rgba(6,182,212,0.5),0_0_100px_rgba(217,70,239,0.4),0_0_140px_rgba(250,204,21,0.3)]'
    },
    { 
      name: 'metallic-silver', 
      displayName: 'Metallic Silver',
      gradient: 'from-slate-200 via-gray-100 to-slate-300',
      border: 'border-slate-300',
      glow: 'shadow-[0_0_40px_rgba(148,163,184,0.6)]'
    },
    { 
      name: 'metallic-gold', 
      displayName: 'Metallic Gold',
      gradient: 'from-yellow-200 via-amber-300 to-yellow-400',
      border: 'border-amber-400',
      glow: 'shadow-[0_0_50px_rgba(251,191,36,0.7)]'
    },
    { 
      name: 'silver', 
      displayName: 'Classic Silver',
      gradient: 'from-gray-300 to-gray-400',
      border: 'border-gray-400',
      glow: ''
    },
    { 
      name: 'black', 
      displayName: 'Classic Black',
      gradient: 'from-gray-700 to-gray-900',
      border: 'border-gray-800',
      glow: ''
    },
  ];

  const selectedColor = colors[selectedIndex];

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header with Live Preview */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Device Color</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Neon + Classic iPod Nano Colors</p>
        
        {/* Live Preview */}
        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="text-xs opacity-70">Preview:</div>
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedColor.gradient} ${selectedColor.glow} border-2 ${selectedColor.border} transition-all duration-300`} />
          <div className="text-xs font-semibold">{selectedColor.displayName}</div>
        </div>
      </div>

      {/* Color Options */}
      <div className="flex-1 overflow-y-auto">
        {colors.map((color, index) => {
          const isSelected = index === selectedIndex;
          const isCurrent = color.name === deviceColor;
          
          return (
            <div
              key={color.name}
              className={`px-4 py-4 flex items-center gap-4 transition-colors ${
                isSelected 
                  ? isClassic 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-cyan-500 text-black'
                  : isClassic
                    ? 'hover:bg-gray-100'
                    : 'hover:bg-slate-700/50'
              }`}
            >
              {/* Color Preview Circle */}
              <div className="relative">
                <div 
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${color.gradient} shadow-lg border-2 ${
                    isCurrent ? 'border-white ring-2 ring-offset-2 ring-blue-400' : color.border
                  } ${color.glow}`}
                />
                {isCurrent && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
              
              {/* Color Name */}
              <div className="flex-1">
                <div className="font-semibold">{color.displayName}</div>
                {isCurrent && (
                  <div className={`text-xs ${isSelected ? 'opacity-80' : isClassic ? 'text-gray-500' : 'text-gray-400'}`}>
                    Current
                  </div>
                )}
              </div>

              {isSelected && (
                <div className="text-xl">›</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`px-4 py-3 border-t ${isClassic ? 'border-gray-200' : 'border-slate-600'}`}>
        <div className={`text-xs text-center ${isClassic ? 'text-gray-600' : 'text-gray-400'} flex items-center justify-center gap-2`}>
          <Palette className="w-4 h-4" />
          <span>Select to change device color</span>
        </div>
      </div>
    </div>
  );
}