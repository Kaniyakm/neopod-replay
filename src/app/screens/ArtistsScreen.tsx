import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { StatusBar } from '../components/StatusBar';
import { useScreenColors } from './ScreenUtils';

interface ArtistsScreenProps {
  selectedIndex: number;
}

const VISIBLE = 6;

export function ArtistsScreen({ selectedIndex }: ArtistsScreenProps) {
  const { playlist } = useMusicPlayer();
  const c = useScreenColors();

  const artists = [...new Set(playlist.map(t => t.artist))].sort();

  const half   = Math.floor(VISIBLE / 2);
  const start  = Math.max(0, Math.min(selectedIndex - half, artists.length - VISIBLE));
  const visible = artists.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <StatusBar />

      {/* Header */}
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Artists</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>{artists.length} Artists</div>
      </div>

      {/* Artist list */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(artist => {
          const idx  = artists.indexOf(artist);
          const sel  = idx === selectedIndex;
          const songCount = playlist.filter(t => t.artist === artist).length;

          return (
            <div
              key={artist}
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
              {/* Left: icon + name + song count */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
                <span style={{
                  fontSize: '10px',
                  width: '13px',
                  textAlign: 'center',
                  flexShrink: 0,
                  color: sel ? c.itemSelectedText : c.itemSub,
                }}>
                  👤
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: sel ? c.itemSelectedText : c.itemText,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {artist}
                  </div>
                  <div style={{
                    fontSize: '8.5px',
                    color: sel ? 'rgba(255,255,255,0.72)' : c.itemSub,
                  }}>
                    {songCount} {songCount === 1 ? 'song' : 'songs'}
                  </div>
                </div>
              </div>

              {/* Right: chevron */}
              <span style={{
                fontSize: '12px',
                color: sel ? 'rgba(255,255,255,0.8)' : c.chevron,
                flexShrink: 0,
              }}>
                ›
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Scroll · Select to view songs</span>
      </div>
    </div>
  );
}