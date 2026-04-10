import React, { useRef, useEffect } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { AlbumArt } from '../components/AlbumArt';
import { StatusBar } from '../components/StatusBar';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

interface MusicLibraryScreenProps {
  selectedIndex: number;
}

const VISIBLE_COUNT = 5;

export function MusicLibraryScreen({ selectedIndex }: MusicLibraryScreenProps) {
  const { playlist, currentTrack } = useMusicPlayer();
  const c = useScreenColors();
  const containerRef = useRef<HTMLDivElement>(null);

  // Windowed rendering — show VISIBLE_COUNT items centred on selection
  const half = Math.floor(VISIBLE_COUNT / 2);
  const startIdx = Math.max(0, Math.min(selectedIndex - half, playlist.length - VISIBLE_COUNT));
  const visible = playlist.slice(startIdx, startIdx + VISIBLE_COUNT);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <StatusBar />
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Music</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>{playlist.length} Songs</div>
      </div>

      <div ref={containerRef} style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(track => {
          const idx = playlist.indexOf(track);
          const sel = idx === selectedIndex;
          const cur = currentTrack?.id === track.id;

          return (
            <div
              key={track.id}
              style={{
                padding: '4px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '24px',
              }}
            >
              <div style={{ width: '22px', height: '22px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <AlbumArt track={track} size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '10.5px', fontWeight: 600, color: sel ? c.itemSelectedText : c.itemText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {track.title}{cur ? ' ♪' : ''}
                </div>
                <div style={{ fontSize: '8.5px', color: sel ? 'rgba(255,255,255,0.75)' : c.itemSub, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {track.artist}
                </div>
              </div>
              <span style={{ fontSize: '8.5px', fontFamily: 'monospace', color: sel ? 'rgba(255,255,255,0.8)' : c.itemSub, flexShrink: 0 }}>
                {fmt(track.duration)}
              </span>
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