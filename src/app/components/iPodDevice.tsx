import React from 'react';
import { ScrollWheel } from './ScrollWheel';
import { useTheme } from '../contexts/ThemeContext';

interface iPodDeviceProps {
  children: React.ReactNode;
  onScroll: (direction: 'up' | 'down') => void;
  onSelect: () => void;
  onMenu: () => void;
}

export function iPodDevice({ children, onScroll, onSelect, onMenu }: iPodDeviceProps) {
  const { colorStyle } = useTheme();

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ background: 'radial-gradient(ellipse at center, #2a2a2a 0%, #111 70%, #000 100%)' }}
    >
      {/* iPod Nano 5G body */}
      <div
        style={{
          width: '156px',
          background: colorStyle.bodyGradient,
          boxShadow: colorStyle.bodyShadow,
          borderRadius: '22px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '14px 10px 20px',
          position: 'relative',
          userSelect: 'none',
          // Subtle edge highlight
          outline: '0.5px solid rgba(255,255,255,0.15)',
        }}
      >
        {/* Screen bezel */}
        <div
          style={{
            width: '134px',
            height: '163px',
            background: colorStyle.bezelBg,
            borderRadius: '8px',
            padding: '3px',
            boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.2)',
            marginBottom: '12px',
            flexShrink: 0,
          }}
        >
          {/* Screen glass */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#000',
              borderRadius: '6px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Subtle screen glare */}
            <div
              style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: '40%',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%)',
                zIndex: 10,
                pointerEvents: 'none',
                borderRadius: '6px 6px 0 0',
              }}
            />
            {children}
          </div>
        </div>

        {/* Click wheel */}
        <ScrollWheel onScroll={onScroll} onSelect={onSelect} onMenu={onMenu} />

        {/* Bottom nano text */}
        <div
          style={{
            marginTop: '10px',
            fontSize: '7px',
            letterSpacing: '1px',
            color: colorStyle.labelColor,
            opacity: 0.55,
            fontFamily: 'Helvetica Neue, sans-serif',
            fontWeight: 300,
          }}
        >
          iPod nano
        </div>
      </div>
    </div>
  );
}
