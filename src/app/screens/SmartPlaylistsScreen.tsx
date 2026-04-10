import React from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { generateSmartPlaylists, SmartPlaylist } from '../data/smartPlaylists';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

interface SmartPlaylistsScreenProps {
  selectedIndex: number;
  onSelectPlaylist?: (playlist: SmartPlaylist) => void;
}

const MOOD_BG: Record<string, { light: string; dark: string }> = {
  energetic: { light: 'rgba(220,60,60,0.08)',  dark: 'rgba(180,40,40,0.25)'  },
  chill:     { light: 'rgba(60,100,220,0.08)', dark: 'rgba(40,80,180,0.25)'  },
  nostalgic: { light: 'rgba(130,60,220,0.08)', dark: 'rgba(100,40,180,0.25)' },
  party:     { light: 'rgba(220,60,150,0.08)', dark: 'rgba(180,40,120,0.25)' },
  mixed:     { light: 'rgba(100,100,100,0.08)',dark: 'rgba(80,80,80,0.25)'   },
};

const VISIBLE = 3; // Show 3 cards — each taller to show description + preview tracks

export function SmartPlaylistsScreen({ selectedIndex, onSelectPlaylist }: SmartPlaylistsScreenProps) {
  const { playlist: tracks } = useMusicPlayer();
  const c = useScreenColors();
  const playlists = generateSmartPlaylists(tracks);

  const half  = Math.floor(VISIBLE / 2);
  const start = Math.max(0, Math.min(selectedIndex - half, playlists.length - VISIBLE));
  const visible = playlists.slice(start, start + VISIBLE);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Smart Playlists</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>AI Nostalgia Engine</div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden', padding: '4px' }}>
        {visible.map(pl => {
          const idx = playlists.findIndex(p => p.id === pl.id);
          const sel = idx === selectedIndex;
          const moodBg = MOOD_BG[pl.mood] ?? MOOD_BG.mixed;
          const cardBg = c.isClassic ? moodBg.light : moodBg.dark;

          return (
            <div
              key={pl.id}
              style={{
                marginBottom: '4px',
                borderRadius: '7px',
                padding: '6px 8px',
                background: sel ? c.itemSelectedBg : cardBg,
                border: sel
                  ? 'none'
                  : `1px solid ${c.isClassic ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.07)'}`,
                boxShadow: sel ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
              }}
            >
              {/* Playlist header row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px' }}>
                <span style={{ fontSize: '14px', lineHeight: 1 }}>{pl.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '10.5px', fontWeight: 700,
                    color: sel ? c.itemSelectedText : c.itemText,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {pl.name}
                  </div>
                </div>
                <span style={{
                  fontSize: '8px', padding: '1px 5px',
                  borderRadius: '10px',
                  background: sel ? 'rgba(255,255,255,0.2)' : (c.isClassic ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.1)'),
                  color: sel ? 'rgba(255,255,255,0.9)' : c.itemSub,
                }}>
                  {pl.tracks.length}
                </span>
              </div>

              {/* Track preview */}
              <div>
                {pl.tracks.slice(0, 2).map((t, ti) => (
                  <div
                    key={t.id}
                    style={{
                      fontSize: '8.5px',
                      color: sel ? 'rgba(255,255,255,0.75)' : c.itemSub,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      lineHeight: '14px',
                    }}
                  >
                    {ti + 1}. {t.title} — {t.artist}
                  </div>
                ))}
                {pl.tracks.length > 2 && (
                  <div style={{
                    fontSize: '8px',
                    color: sel ? 'rgba(255,255,255,0.5)' : c.footerText,
                  }}>
                    +{pl.tracks.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>
          {playlists.length} playlists · Select to play
        </span>
      </div>
    </div>
  );
}