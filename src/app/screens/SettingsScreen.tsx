import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useScreenColors } from './ScreenUtils';

interface SettingsScreenProps {
  selectedIndex: number;
}

export function SettingsScreen({ selectedIndex }: SettingsScreenProps) {
  const { theme, deviceColor } = useTheme();
  const { shuffle, repeat, volume } = useMusicPlayer();
  const c = useScreenColors();

  const colorLabel = deviceColor.charAt(0).toUpperCase() + deviceColor.slice(1);
  const repeatLabel = repeat === 'off' ? 'Off' : repeat === 'one' ? 'One' : 'All';

  const settings = [
    { label: 'Theme',        value: theme === 'classic' ? 'Classic' : 'Modern', icon: '◐', arrow: false },
    { label: 'Device Color', value: colorLabel,                                   icon: '◈', arrow: true  },
    { label: 'Shuffle',      value: shuffle ? 'On' : 'Off',                      icon: '⇄', arrow: false },
    { label: 'Repeat',       value: repeatLabel,                                  icon: '↻', arrow: false },
    { label: 'About',        value: 'NeoPod v2.0',                               icon: 'ℹ', arrow: false },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header */}
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Settings</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>Preferences</div>
      </div>

      {/* Settings list */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {settings.map((s, i) => {
          const sel = i === selectedIndex;
          return (
            <div
              key={s.label}
              style={{
                padding: '5px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '24px',
              }}
            >
              {/* Left: icon + label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{
                  fontSize: '11px',
                  width: '14px',
                  textAlign: 'center',
                  color: sel ? c.itemSelectedText : c.itemSub,
                  flexShrink: 0,
                }}>
                  {s.icon}
                </span>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: sel ? c.itemSelectedText : c.itemText,
                }}>
                  {s.label}
                </span>
              </div>

              {/* Right: value + optional chevron */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0 }}>
                <span style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  color: sel ? 'rgba(255,255,255,0.8)' : c.itemSub,
                }}>
                  {s.value}
                </span>
                {s.arrow && (
                  <span style={{
                    fontSize: '12px',
                    color: sel ? 'rgba(255,255,255,0.8)' : c.chevron,
                  }}>
                    ›
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Version footer */}
      <div style={{
        padding: '5px 8px',
        background: c.footerBg,
        borderTop: `1px solid ${c.border}`,
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '8px',
          fontFamily: 'monospace',
          color: c.footerText,
        }}>
          <span>NeoPod v2.0</span>
          <span>25 tracks</span>
        </div>
      </div>
    </div>
  );
}