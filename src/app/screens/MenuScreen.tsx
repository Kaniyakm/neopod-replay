import React from 'react';
import { StatusBar } from '../components/StatusBar';
import { useScreenColors } from '../screens/ScreenUtils'; 
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { generateSmartPlaylists } from '../data/smartPlaylists';

interface MenuScreenProps {
  selectedIndex: number;
}

export function MenuScreen({ selectedIndex }: MenuScreenProps) {
  const c = useScreenColors();
  const { playlist } = useMusicPlayer();
  const smartPlaylists = generateSmartPlaylists(playlist);

  const uniqueArtists = Array.from(new Set(playlist.map(t => t.artist)));
  const uniqueAlbums  = Array.from(new Set(playlist.map(t => t.album)));

  const menuItems = [
    { label: 'Music',       sub: `${playlist.length} songs`,          icon: '♫' },
    { label: 'Playlists',   sub: `${smartPlaylists.length} playlists`, icon: '☰' },
    { label: 'Artists',     sub: `${uniqueArtists.length} artists`,    icon: '👤' },
    { label: 'Albums',      sub: `${uniqueAlbums.length} albums`,      icon: '◉' },
    { label: 'Now Playing', sub: 'Current track',                      icon: '▶' },
    { label: 'Settings',    sub: 'Preferences',                        icon: '⚙' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      <StatusBar />

      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '13px', fontWeight: 800, color: c.headerText, letterSpacing: '-0.3px' }}>
          iPod
        </div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>Main Menu</div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {menuItems.map((item, i) => {
          const sel = i === selectedIndex;
          return (
            <div
              key={item.label}
              style={{
                padding: '4px 8px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: sel ? c.itemSelectedBg : c.itemBg,
                borderBottom: `1px solid ${c.border}`,
                minHeight: '22px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flex: 1, minWidth: 0 }}>
                <span style={{
                  fontSize: '10px', width: '13px', textAlign: 'center', flexShrink: 0,
                  color: sel ? c.itemSelectedText : c.itemSub,
                }}>
                  {item.icon}
                </span>
                <span style={{
                  fontSize: '11px', fontWeight: 600,
                  color: sel ? c.itemSelectedText : c.itemText,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {item.label}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0 }}>
                <span style={{ fontSize: '9px', color: sel ? 'rgba(255,255,255,0.72)' : c.itemSub }}>
                  {item.sub}
                </span>
                <span style={{ fontSize: '12px', color: sel ? 'rgba(255,255,255,0.8)' : c.chevron }}>›</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>Scroll · Select</span>
      </div>
    </div>
  );
}