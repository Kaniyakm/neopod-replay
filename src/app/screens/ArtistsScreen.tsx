import React from 'react';
import { useTheme, DeviceColor, DEVICE_COLOR_STYLES } from '../contexts/ThemeContext';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

interface ColorPickerScreenProps {
  selectedIndex: number;
}

const COLORS: { id: DeviceColor; label: string }[] = [
  { id: 'silver',  label: 'Silver'  },
  { id: 'blue',    label: 'Blue'    },
  { id: 'green',   label: 'Green'   },
  { id: 'pink',    label: 'Pink'    },
  { id: 'purple',  label: 'Purple'  },
  { id: 'orange',  label: 'Orange'  },
  { id: 'yellow',  label: 'Yellow'  },
  { id: 'black',   label: 'Black'   },
  { id: 'red',     label: 'Red'     },
];

// Derive a representative swatch hex from the body gradient string
const SWATCHES: Record<DeviceColor, string> = {
  silver:  '#d0d0d0',
  blue:    '#4a90c4',
  green:   '#5aaa58',
  pink:    '#d0607a',
  purple:  '#7d5bab',
  orange:  '#e08040',
  yellow:  '#e8c830',
  black:   '#333333',
  red:     '#c03030',
};

const VISIBLE = 7;

export function ColorPickerScreen({ selectedIndex }: ColorPickerScreenProps) {
  const { deviceColor } = useTheme();
  const c = useScreenColors();

  // Preview: show the color highlighted at selectedIndex
  const previewColor = COLORS[Math.min(selectedIndex, COLORS.length - 1)];

  const half  = Math.floor(VISIBLE / 2);
  const start = Math.max(0, Math.min(selectedIndex - half, COLORS.length - VISIBLE));
  const visible = COLORS.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header with live preview */}
      <div style={{ background: c.headerBg, padding: '5px 8px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Device Color</div>
            <div style={{ fontSize: '9px', color: c.headerSub }}>iPod Nano 5G palette</div>
          </div>
          {/* Mini device preview swatch */}
          <div style={{
            width: '28px', height: '48px',
            borderRadius: '6px',
            background: DEVICE_COLOR_STYLES[previewColor.id].bodyGradient,
            boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.2)',
            transition: 'background 0.2s',
          }} />
        </div>
      </div>

      {/* Color list */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(col => {
          const idx = COLORS.findIndex(c => c.id === col.id);
          const sel    = idx === selectedIndex;
          const active = col.id === deviceColor;

          return (
            <div
              key={col.id}
              style={{
                padding: '5px 8px',
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '22px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Swatch circle */}
                <div style={{
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: SWATCHES[col.id],
                  border: '1px solid rgba(0,0,0,0.2)',
                  flexShrink: 0,
                  boxShadow: active ? '0 0 0 2px #fff, 0 0 0 3px #4466cc' : 'none',
                  transition: 'box-shadow 0.15s',
                }} />
                <span style={{
                  fontSize: '11px', fontWeight: 600,
                  color: sel ? c.itemSelectedText : c.itemText,
                }}>
                  {col.label}
                </span>
              </div>
              {active && (
                <span style={{
                  fontSize: '12px', fontWeight: 700,
                  color: sel ? '#fff' : (c.isClassic ? '#4466cc' : '#60a5fa'),
                }}>
                  ✓
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Select to apply color</span>
      </div>
    </div>
  );
}