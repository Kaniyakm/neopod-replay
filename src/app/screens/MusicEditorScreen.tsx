import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { AlbumArt } from '../components/AlbumArt';
import { useScreenColors, fmt } from './ScreenUtils.tsx';


interface MusicEditorScreenProps {
  selectedIndex: number;
}

const VISIBLE = 4;

export function MusicEditorScreen({ selectedIndex }: MusicEditorScreenProps) {
  const { playlist } = useMusicPlayer();
  const c = useScreenColors();

  const selectedTrack = playlist[selectedIndex];

  const half  = Math.floor(VISIBLE / 2);
  const start = Math.max(0, Math.min(selectedIndex - half, playlist.length - VISIBLE));
  const visible = playlist.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header */}
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Music Library</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>Track Details</div>
      </div>

      {/* Selected track detail card */}
      {selectedTrack && (
        <div style={{
          margin: '6px 8px 4px',
          padding: '8px',
          borderRadius: '8px',
          background: c.isClassic
            ? 'linear-gradient(135deg,#e8f0ff,#d8ecff)'
            : 'linear-gradient(135deg,#1e3050,#0f1e38)',
          border: `1px solid ${c.isClassic ? 'rgba(68,102,204,0.2)' : 'rgba(68,102,204,0.15)'}`,
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '5px', overflow: 'hidden', flexShrink: 0 }}>
              <AlbumArt track={selectedTrack} size={36} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: '11px', fontWeight: 700,
                color: c.itemText,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {selectedTrack.title}
              </div>
              <div style={{ fontSize: '9px', color: c.itemSub }}>{selectedTrack.artist}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px' }}>
            {[
              { k: 'Album',    v: selectedTrack.album  },
              { k: 'Genre',    v: selectedTrack.genre  },
              { k: 'Year',     v: String(selectedTrack.year) },
              { k: 'Duration', v: fmt(selectedTrack.duration) },
            ].map(row => (
              <div key={row.k} style={{ fontSize: '8.5px' }}>
                <span style={{ color: c.itemSub }}>{row.k}: </span>
                <span style={{ color: c.itemText, fontWeight: 600 }}>{row.v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Track list */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {visible.map(track => {
          const idx = playlist.indexOf(track);
          const sel = idx === selectedIndex;
          return (
            <div
              key={track.id}
              style={{
                padding: '4px 8px',
                display: 'flex', alignItems: 'center', gap: '6px',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '22px',
              }}
            >
              <span style={{
                fontSize: '9px', fontFamily: 'monospace', width: '18px', textAlign: 'right',
                color: sel ? 'rgba(255,255,255,0.65)' : c.itemSub, flexShrink: 0,
              }}>
                {idx + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '10.5px', fontWeight: 600,
                  color: sel ? c.itemSelectedText : c.itemText,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {track.title}
                </div>
                <div style={{
                  fontSize: '8.5px',
                  color: sel ? 'rgba(255,255,255,0.72)' : c.itemSub,
                }}>
                  {track.artist}
                </div>
              </div>
              <span style={{
                fontSize: '8.5px', fontFamily: 'monospace', flexShrink: 0,
                color: sel ? 'rgba(255,255,255,0.75)' : c.itemSub,
              }}>
                {fmt(track.duration)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer totals */}
      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>
          {playlist.length} tracks · {Math.floor(playlist.reduce((a, t) => a + t.duration, 0) / 60)} min
        </span>
      </div>
    </div>
  );
}