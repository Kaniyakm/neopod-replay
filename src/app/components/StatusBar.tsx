import React, { useState, useEffect } from 'react';
import { Battery, BatteryCharging } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function StatusBar() {
  const [time, setTime] = useState(new Date());
  const [battery] = useState(87); // Mock battery level
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`px-3 py-1 flex items-center justify-between text-xs ${isClassic ? 'text-gray-700' : 'text-gray-300'}`}>
      <div className="flex items-center gap-1">
        <Battery className="w-3 h-3" />
        <span className="font-mono">{battery}%</span>
      </div>
      <div className="font-mono">
        {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
}
