import React from 'react';
import { useTheme, DeviceColor } from '../contexts/ThemeContext';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useScreenColors } from './ScreenUtils.tsx';

// ─── SettingsScreen ───────────────────────────────────────────────

interface SettingsScreenProps {
  selectedIndex: number;
}

export function SettingsScreen({ selectedIndex }: SettingsScreenProps) {
  const { theme, deviceColor } = useTheme();
  const { shuffle, repeat, volume } = useMusicPlayer();
  const c = useScreenColors();

  const settings = [
    { label: 'Theme',        value: theme === 'classic' ? 'Classic' : 'Modern',                         icon: '◐', hasArrow: false },
    { label: 'Device Color', value: deviceColor.charAt(0).toUpperCase() + deviceColor.slice(1),         icon: '◈', hasArrow: true  },
    { label: 'Shuffle',      value: shuffle ? 'On' : 'Off',                                              icon: '⇄', hasArrow: false },
    { label: 'Repeat',       value: repeat === 'off' ? 'Off' : repeat === 'one' ? 'One' : 'All',        icon: '↻', hasArrow: false },
    { label: 'About',        value: 'v2.0',                                                               icon: 'ℹ', hasArrow: false },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Settings</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>Preferences</div>
      </div>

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
                minHeight: '23px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '10px', color: sel ? c.itemSelectedText : c.itemSub, width: '13px', textAlign: 'center' }}>{s.icon}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: sel ? c.itemSelectedText : c.itemText }}>{s.label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <span style={{ fontSize: '9.5px', fontFamily: 'monospace', color: sel ? 'rgba(255,255,255,0.8)' : c.itemSub }}>{s.value}</span>
                {s.hasArrow && <span style={{ fontSize: '11px', color: sel ? 'rgba(255,255,255,0.8)' : c.chevron }}>›</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Version footer */}
      <div style={{ padding: '5px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', color: c.footerText, fontFamily: 'monospace' }}>
          <span>NeoPod v2.0</span>
          <span>25 tracks</span>
        </div>
      </div>
    </div>
  );
}

// ─── ColorPickerScreen ────────────────────────────────────────────

const COLORS: { id: DeviceColor; label: string; swatch: string }[] = [
  { id: 'silver',  label: 'Silver',  swatch: '#c8c8c8' },
  { id: 'blue',    label: 'Blue',    swatch: '#4a90c4' },
  { id: 'green',   label: 'Green',   swatch: '#5aaa58' },
  { id: 'pink',    label: 'Pink',    swatch: '#d0607a' },
  { id: 'purple',  label: 'Purple',  swatch: '#7d5bab' },
  { id: 'orange',  label: 'Orange',  swatch: '#e08040' },
  { id: 'yellow',  label: 'Yellow',  swatch: '#e0b030' },
  { id: 'black',   label: 'Black',   swatch: '#333333' },
  { id: 'red',     label: 'Red',     swatch: '#c03030' },
];

export function ColorPickerScreen({ selectedIndex }: { selectedIndex: number }) {
  const { deviceColor } = useTheme();
  const c = useScreenColors();

  const half = 3;
  const start = Math.max(0, Math.min(selectedIndex - half, COLORS.length - 7));
  const visible = COLORS.slice(start, start + 7);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Device Color</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(col => {
          const idx = COLORS.indexOf(col);
          const sel = idx === selectedIndex;
          const active = col.id === deviceColor;
          return (
            <div
              key={col.id}
              style={{
                padding: '5px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '22px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{
                  width: '15px', height: '15px', borderRadius: '50%',
                  background: col.swatch,
                  border: '1px solid rgba(0,0,0,0.2)',
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: '11px', fontWeight: 600, color: sel ? c.itemSelectedText : c.itemText }}>{col.label}</span>
              </div>
              {active && (
                <span style={{ fontSize: '12px', fontWeight: 700, color: sel ? 'white' : (c.isClassic ? '#4466cc' : '#38bdf8') }}>✓</span>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Select to apply</span>
      </div>
    </div>
  );
}