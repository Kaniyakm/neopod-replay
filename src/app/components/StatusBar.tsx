import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export function StatusBar() {
  const [time, setTime] = useState(() => new Date());
  const { theme } = useTheme();
  const isClassic = theme === 'classic';
  const battery = 87;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pct = battery;

  return (
    <div
      className={`px-2 py-0.5 flex items-center justify-between text-[9px] font-mono ${
        isClassic ? 'text-white' : 'text-gray-300'
      }`}
      style={{ background: 'linear-gradient(180deg,#5577bb 0%,#3355aa 100%)', minHeight: '16px' }}
    >
      <span>{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
      <div className="flex items-center gap-1">
        <span>{pct}%</span>
        {/* Battery icon */}
        <div className="flex items-center">
          <div
            style={{
              width: '16px', height: '8px',
              border: '1px solid rgba(255,255,255,0.7)',
              borderRadius: '2px',
              padding: '1px',
              display: 'flex',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                background: pct > 20 ? '#7fff7f' : '#ff4444',
                borderRadius: '1px',
              }}
            />
          </div>
          <div
            style={{
              width: '2px', height: '4px',
              background: 'rgba(255,255,255,0.7)',
              borderRadius: '0 1px 1px 0',
              marginTop: '2px',
            }}
          />
        </div>
      </div>
    </div>
  );
}