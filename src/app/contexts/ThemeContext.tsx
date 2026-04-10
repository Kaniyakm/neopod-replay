import React, { createContext, useContext, useState } from 'react';

export type ThemeMode = 'classic' | 'modern';

export type DeviceColor =
  | 'silver'
  | 'blue'
  | 'green'
  | 'pink'
  | 'purple'
  | 'orange'
  | 'yellow'
  | 'black'
  | 'red';

export interface ColorStyle {
  bodyGradient: string;
  bodyShadow: string;
  wheelGradient: string;
  centerGradient: string;
  labelColor: string;
  bezelBg: string;
}

export const DEVICE_COLOR_STYLES: Record<DeviceColor, ColorStyle> = {
  silver: {
    bodyGradient: 'linear-gradient(175deg, #e8e8e8 0%, #d0d0d0 40%, #c0c0c0 100%)',
    bodyShadow: '0 24px 70px rgba(0,0,0,0.65), 0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.85)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #d8d8d8, #b0b0b0 50%, #989898)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #e8e8e8, #c8c8c8 60%, #b8b8b8)',
    labelColor: '#555',
    bezelBg: '#1a1a1a',
  },
  blue: {
    bodyGradient: 'linear-gradient(175deg, #6ab0d4 0%, #4a90c4 40%, #2a6898 100%)',
    bodyShadow: '0 24px 70px rgba(42,104,152,0.6), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #5aa0c4, #3a78a4 50%, #2a5880)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #6ab0d4, #4a90c4 60%, #2a6898)',
    labelColor: 'rgba(255,255,255,0.85)',
    bezelBg: '#0a1a2e',
  },
  green: {
    bodyGradient: 'linear-gradient(175deg, #7bc47a 0%, #5aaa58 40%, #3a8838 100%)',
    bodyShadow: '0 24px 70px rgba(58,136,56,0.55), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #6ab468, #4a9848 50%, #2a7830)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #7bc47a, #5aaa58 60%, #3a8838)',
    labelColor: 'rgba(255,255,255,0.85)',
    bezelBg: '#0a1a0a',
  },
  pink: {
    bodyGradient: 'linear-gradient(175deg, #e8829a 0%, #d0607a 40%, #b04060 100%)',
    bodyShadow: '0 24px 70px rgba(176,64,96,0.55), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #d87090, #b85070 50%, #984050)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #e8829a, #d0607a 60%, #b04060)',
    labelColor: 'rgba(255,255,255,0.9)',
    bezelBg: '#1a0a10',
  },
  purple: {
    bodyGradient: 'linear-gradient(175deg, #9b7bcb 0%, #7d5bab 40%, #5d3b8b 100%)',
    bodyShadow: '0 24px 70px rgba(93,59,139,0.55), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #8b6bbb, #6b4b9b 50%, #4b2b7b)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #9b7bcb, #7d5bab 60%, #5d3b8b)',
    labelColor: 'rgba(255,255,255,0.9)',
    bezelBg: '#0e0814',
  },
  orange: {
    bodyGradient: 'linear-gradient(175deg, #f0a060 0%, #e08040 40%, #c06020 100%)',
    bodyShadow: '0 24px 70px rgba(192,96,32,0.55), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #e09050, #c07030 50%, #a05010)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #f0a060, #e08040 60%, #c06020)',
    labelColor: 'rgba(255,255,255,0.9)',
    bezelBg: '#1a0e00',
  },
  yellow: {
    bodyGradient: 'linear-gradient(175deg, #f8e060 0%, #e8c830 40%, #c8a010 100%)',
    bodyShadow: '0 24px 70px rgba(200,160,16,0.5), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #e8d050, #c8b020 50%, #a89000)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #f8e060, #e8c830 60%, #c8a010)',
    labelColor: 'rgba(80,60,0,0.85)',
    bezelBg: '#1a1400',
  },
  black: {
    bodyGradient: 'linear-gradient(175deg, #505050 0%, #2e2e2e 40%, #181818 100%)',
    bodyShadow: '0 24px 70px rgba(0,0,0,0.85), 0 8px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #555, #2a2a2a 50%, #111)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #555, #333 60%, #1a1a1a)',
    labelColor: 'rgba(200,200,200,0.85)',
    bezelBg: '#000',
  },
  red: {
    bodyGradient: 'linear-gradient(175deg, #e05050 0%, #c03030 40%, #a01010 100%)',
    bodyShadow: '0 24px 70px rgba(160,16,16,0.6), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
    wheelGradient: 'radial-gradient(circle at 35% 30%, #d04040, #a02020 50%, #800000)',
    centerGradient: 'radial-gradient(circle at 40% 35%, #e05050, #c03030 60%, #a01010)',
    labelColor: 'rgba(255,255,255,0.9)',
    bezelBg: '#1a0000',
  },
};

interface ThemeContextType {
  theme: ThemeMode;
  deviceColor: DeviceColor;
  toggleTheme: () => void;
  setDeviceColor: (color: DeviceColor) => void;
  colorStyle: ColorStyle;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('classic');
  const [deviceColor, setDeviceColorState] = useState<DeviceColor>('silver');

  const toggleTheme = () =>
    setTheme(prev => (prev === 'classic' ? 'modern' : 'classic'));

  const setDeviceColor = (color: DeviceColor) => setDeviceColorState(color);

  const colorStyle = DEVICE_COLOR_STYLES[deviceColor];

  return (
    <ThemeContext.Provider value={{ theme, deviceColor, toggleTheme, setDeviceColor, colorStyle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
