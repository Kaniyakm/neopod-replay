import React from 'react';
import { StatusBar } from '../components/StatusBar';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { generateSmartPlaylists } from '../data/smartPlaylists';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

interface PlaylistsScreenProps {
  selectedIndex: number;
}

const VISIBLE = 6;

export function PlaylistsScreen({ selectedIndex }: PlaylistsScreenProps) {
  const { playlist: tracks } = useMusicPlayer();
  const c = useScreenColors();
  const playlists = generateSmartPlaylists(tracks);

  const half  = Math.floor(VISIBLE / 2);
  const start = Math.max(0, Math.min(selectedIndex - half, playlists.length - VISIBLE));
  const visible = playlists.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <StatusBar />

      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Playlists</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>{playlists.length} Smart Playlists</div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(pl => {
          const idx = playlists.findIndex(p => p.id === pl.id);
          const sel = idx === selectedIndex;
          return (
            <div
              key={pl.id}
              style={{
                padding: '4px 8px',
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: '13px', flexShrink: 0 }}>{pl.emoji}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '10.5px', fontWeight: 600,
                    color: sel ? c.itemSelectedText : c.itemText,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {pl.name}
                  </div>
                  <div style={{
                    fontSize: '8.5px',
                    color: sel ? 'rgba(255,255,255,0.72)' : c.itemSub,
                  }}>
                    {pl.tracks.length} tracks
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '12px', color: sel ? 'rgba(255,255,255,0.8)' : c.chevron, flexShrink: 0 }}>›</span>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Select to play</span>
      </div>
    </div>
  );
}