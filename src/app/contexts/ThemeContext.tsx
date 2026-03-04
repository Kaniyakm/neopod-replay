import React, { createContext, useContext, useState } from 'react';

export type ThemeMode = 'classic' | 'modern';
export type DeviceColor = 
  | 'turquoise' 
  | 'rose gold' 
  | 'pink' 
  | 'silver' 
  | 'black' 
  | 'orange' 
  | 'neon-blue' 
  | 'neon-purple' 
  | 'iridescent' 
  | 'holographic' 
  | 'metallic-silver' 
  | 'metallic-gold';

interface ThemeContextType {
  theme: ThemeMode;
  deviceColor: DeviceColor;
  toggleTheme: () => void;
  setDeviceColor: (color: DeviceColor) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('classic');
  const [deviceColor, setDeviceColorState] = useState<DeviceColor>('holographic');

  const toggleTheme = () => {
    setTheme(prev => prev === 'classic' ? 'modern' : 'classic');
  };

  const setDeviceColor = (color: DeviceColor) => {
    setDeviceColorState(color);
  };

  return (
    <ThemeContext.Provider value={{ theme, deviceColor, toggleTheme, setDeviceColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}