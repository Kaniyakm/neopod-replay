import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { AlbumArt } from '../components/AlbumArt';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

export function NowPlayingScreen() {
  const { currentTrack, isPlaying, currentTime, shuffle, repeat, volume } = useMusicPlayer();
  const c = useScreenColors();

  if (!currentTrack) {
    return (
      <div style={{ height: '100%', background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '10px', color: c.itemSub }}>No track selected</span>
      </div>
    );
  }

  const pct = Math.min(100, (currentTime / currentTrack.duration) * 100);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header */}
      <div style={{ background: c.headerBg, padding: '3px 8px', flexShrink: 0, textAlign: 'center' }}>
        <span style={{ fontSize: '10px', fontWeight: 600, color: c.headerText }}>Now Playing</span>
      </div>

      {/* Album art */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 5px', flexShrink: 0 }}>
        <div style={{ width: '76px', height: '76px', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 3px 10px rgba(0,0,0,0.4)', position: 'relative' }}>
          <AlbumArt track={currentTrack} size={76} />
          {isPlaying && (
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '4px',
              border: '2px solid rgba(100,200,100,0.7)',
              animation: 'pulse 2s infinite',
            }} />
          )}
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>

      {/* Track info */}
      <div style={{ padding: '0 8px 4px', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: c.itemText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {currentTrack.title}
        </div>
        <div style={{ fontSize: '9.5px', color: c.itemSub, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '1px' }}>
          {currentTrack.artist}
        </div>
        <div style={{ fontSize: '8.5px', color: c.footerText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {currentTrack.album} · {currentTrack.genre}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ padding: '0 10px 3px', flexShrink: 0 }}>
        <div style={{ height: '3px', background: c.isClassic ? '#ccc' : '#334155', borderRadius: '2px', position: 'relative', overflow: 'visible' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg,#4466cc,#7799ee)', borderRadius: '2px' }} />
          <div style={{
            width: '7px', height: '7px', background: '#4466cc', borderRadius: '50%',
            position: 'absolute', top: '-2px', left: `calc(${pct}% - 3.5px)`,
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
          <span style={{ fontSize: '8.5px', fontFamily: 'monospace', color: c.footerText }}>{fmt(currentTime)}</span>
          <span style={{ fontSize: '8.5px', fontFamily: 'monospace', color: c.footerText }}>{fmt(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Status row */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', padding: '2px 0', flexShrink: 0 }}>
        {[
          { label: '⇄ Shuffle', active: shuffle },
          { label: repeat === 'one' ? '↻¹ One' : repeat === 'all' ? '↻ All' : '↻ Off', active: repeat !== 'off' },
          { label: `🔊 ${Math.round(volume * 100)}%`, active: false },
        ].map(s => (
          <span
            key={s.label}
            style={{
              fontSize: '8px',
              color: s.active ? (c.isClassic ? '#4466cc' : '#38bdf8') : c.footerText,
              fontWeight: s.active ? 700 : 400,
            }}
          >
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}