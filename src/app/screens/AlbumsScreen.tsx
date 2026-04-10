import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { AlbumArt } from '../components/AlbumArt';
import { StatusBar } from '../components/StatusBar';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

interface AlbumsScreenProps {
  selectedIndex: number;
}

const VISIBLE = 6;

export function AlbumsScreen({ selectedIndex }: AlbumsScreenProps) {
  const { playlist } = useMusicPlayer();
  const c = useScreenColors();

  // Deduplicate albums, preserve first occurrence metadata
  const albumMap = new Map(playlist.map(t => [t.album, t]));
  const albums = [...albumMap.values()].sort((a, b) => a.album.localeCompare(b.album));

  const half  = Math.floor(VISIBLE / 2);
  const start = Math.max(0, Math.min(selectedIndex - half, albums.length - VISIBLE));
  const visible = albums.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <StatusBar />

      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Albums</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>{albums.length} Albums</div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(track => {
          const idx = albums.findIndex(a => a.album === track.album);
          const sel = idx === selectedIndex;
          return (
            <div
              key={track.album}
              style={{
                padding: '4px 8px',
                display: 'flex', alignItems: 'center', gap: '6px',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '26px',
              }}
            >
              <div style={{ width: '22px', height: '22px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <AlbumArt track={track} size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '10.5px', fontWeight: 600,
                  color: sel ? c.itemSelectedText : c.itemText,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {track.album}
                </div>
                <div style={{
                  fontSize: '8.5px',
                  color: sel ? 'rgba(255,255,255,0.72)' : c.itemSub,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {track.artist} · {track.year}
                </div>
              </div>
              {sel && <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)', flexShrink: 0 }}>›</span>}
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Scroll · Select to view</span>
      </div>
    </div>
  );
}