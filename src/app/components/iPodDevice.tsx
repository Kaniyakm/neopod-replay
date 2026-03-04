import React from 'react';
import { ScrollWheel } from './ScrollWheel';
import { useTheme, DeviceColor } from '../contexts/ThemeContext';

interface iPodDeviceProps {
  children: React.ReactNode;
  onScroll: (direction: 'up' | 'down') => void;
  onSelect: () => void;
  onMenu: () => void;
}

export function iPodDevice({ children, onScroll, onSelect, onMenu }: iPodDeviceProps) {
  const { theme, deviceColor } = useTheme();

  const isClassic = theme === 'classic';

  // Color definitions for device bezel
  const getColorStyles = (color: DeviceColor) => {
    switch (color) {
      case 'turquoise':
        return {
          gradient: 'bg-gradient-to-b from-cyan-400 to-teal-500',
          shadow: '0 20px 60px rgba(6, 182, 212, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
          border: 'border-cyan-600/20'
        };
      case 'rose gold':
        return {
          gradient: 'bg-gradient-to-br from-rose-400 via-pink-300 to-amber-200',
          shadow: '0 20px 60px rgba(251, 113, 133, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
          border: 'border-rose-400/30'
        };
      case 'pink':
        return {
          gradient: 'bg-gradient-to-b from-pink-400 to-fuchsia-500',
          shadow: '0 20px 60px rgba(236, 72, 153, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
          border: 'border-pink-600/20'
        };
      case 'orange':
        return {
          gradient: 'bg-gradient-to-br from-orange-400 via-amber-500 to-orange-600',
          shadow: '0 0 40px rgba(251, 146, 60, 0.6), 0 0 80px rgba(251, 146, 60, 0.3), 0 20px 60px rgba(249, 115, 22, 0.4), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 0 60px rgba(251, 146, 60, 0.1)',
          border: 'border-orange-400/40'
        };
      case 'neon-blue':
        return {
          gradient: 'bg-gradient-to-br from-blue-400 via-cyan-500 to-blue-600',
          shadow: '0 0 50px rgba(59, 130, 246, 0.8), 0 0 100px rgba(59, 130, 246, 0.4), 0 20px 60px rgba(37, 99, 235, 0.5), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 80px rgba(59, 130, 246, 0.15)',
          border: 'border-blue-400/50'
        };
      case 'neon-purple':
        return {
          gradient: 'bg-gradient-to-br from-purple-400 via-violet-500 to-purple-600',
          shadow: '0 0 50px rgba(168, 85, 247, 0.8), 0 0 100px rgba(168, 85, 247, 0.4), 0 20px 60px rgba(147, 51, 234, 0.5), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 80px rgba(168, 85, 247, 0.15)',
          border: 'border-purple-400/50'
        };
      case 'iridescent':
        return {
          gradient: 'bg-gradient-to-br from-pink-300 via-purple-300 via-blue-300 to-cyan-300',
          shadow: '0 0 60px rgba(236, 72, 153, 0.4), 0 0 100px rgba(139, 92, 246, 0.3), 0 0 140px rgba(59, 130, 246, 0.2), 0 20px 60px rgba(168, 85, 247, 0.4), inset 0 1px 2px rgba(255,255,255,0.8), inset 0 0 100px rgba(255, 255, 255, 0.1)',
          border: 'border-white/60'
        };
      case 'holographic':
        return {
          gradient: 'bg-gradient-to-br from-cyan-200 via-fuchsia-200 via-yellow-200 to-cyan-200',
          shadow: '0 0 60px rgba(6, 182, 212, 0.5), 0 0 100px rgba(217, 70, 239, 0.4), 0 0 140px rgba(250, 204, 21, 0.3), 0 20px 60px rgba(139, 92, 246, 0.4), inset 0 2px 4px rgba(255,255,255,0.9), inset 0 0 120px rgba(255, 255, 255, 0.2)',
          border: 'border-white/70'
        };
      case 'metallic-silver':
        return {
          gradient: 'bg-gradient-to-br from-slate-200 via-gray-100 to-slate-300',
          shadow: '0 0 40px rgba(148, 163, 184, 0.6), 0 20px 60px rgba(71, 85, 105, 0.4), inset 0 2px 4px rgba(255,255,255,0.9), inset 0 -2px 4px rgba(0,0,0,0.1), inset 0 0 80px rgba(226, 232, 240, 0.3)',
          border: 'border-slate-300/60'
        };
      case 'metallic-gold':
        return {
          gradient: 'bg-gradient-to-br from-yellow-200 via-amber-300 to-yellow-400',
          shadow: '0 0 50px rgba(251, 191, 36, 0.7), 0 20px 60px rgba(245, 158, 11, 0.5), inset 0 2px 4px rgba(255,255,255,0.8), inset 0 -2px 4px rgba(180, 83, 9, 0.2), inset 0 0 80px rgba(252, 211, 77, 0.2)',
          border: 'border-yellow-400/60'
        };
      case 'silver':
        return {
          gradient: 'bg-gradient-to-b from-gray-50 to-white',
          shadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
          border: 'border-gray-200'
        };
      case 'black':
        return {
          gradient: 'bg-gradient-to-b from-gray-700 to-gray-900',
          shadow: '0 20px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)',
          border: 'border-gray-800'
        };
      default:
        return {
          gradient: 'bg-gradient-to-b from-gray-50 to-white',
          shadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
          border: 'border-gray-200'
        };
    }
  };

  const colorStyles = getColorStyles(deviceColor);
  const textColor = 
    deviceColor === 'black'
      ? 'text-white' 
      : deviceColor === 'holographic' || deviceColor === 'iridescent' || deviceColor === 'metallic-silver' || deviceColor === 'metallic-gold'
        ? 'text-gray-700'
        : 'text-gray-800';

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* iPod Device */}
      <div 
        className={`relative flex flex-col items-center gap-6 p-8 rounded-3xl shadow-2xl transition-all duration-500 ${colorStyles.gradient} ${colorStyles.border} border`}
        style={{
          width: '420px',
          boxShadow: colorStyles.shadow
        }}
      >
        {/* Replay Logo */}
        <div className={`text-center mb-2 ${textColor}`}>
          <div className="text-2xl font-bold tracking-wider">REPLAY™</div>
          <div className="text-xs tracking-widest opacity-60">NEOPOD</div>
        </div>

        {/* Screen */}
        <div 
          className={`w-full rounded-xl overflow-hidden shadow-lg transition-all duration-500 ${
            isClassic 
              ? 'bg-gradient-to-b from-blue-50 to-white border-2 border-gray-300' 
              : 'bg-gradient-to-b from-slate-700 to-slate-800 border-2 border-slate-600'
          }`}
          style={{
            height: '280px',
            boxShadow: isClassic
              ? 'inset 0 2px 8px rgba(0,0,0,0.1)'
              : 'inset 0 2px 8px rgba(0,0,0,0.5)'
          }}
        >
          {children}
        </div>

        {/* Scroll Wheel */}
        <div className="mt-4">
          <ScrollWheel 
            onScroll={onScroll}
            onSelect={onSelect}
            onMenu={onMenu}
          />
        </div>

        {/* Bottom Branding */}
        <div className={`text-xs text-center mt-2 ${textColor} opacity-60`}>
          <div className="font-mono">Designed in Figma™</div>
        </div>
      </div>
    </div>
  );
}