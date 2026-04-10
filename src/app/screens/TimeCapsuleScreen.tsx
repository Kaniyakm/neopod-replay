import React from 'react';
import { useListeningHistory } from '../contexts/ListeningHistoryContext';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

export function TimeCapsuleScreen() {
  const c = useScreenColors();
  const { getOnThisDay, getDailyStats, getTopTracks, getTotalListeningTime, getRecentSessions } = useListeningHistory();

  const onThisDay    = getOnThisDay();
  const todayStats   = getDailyStats(new Date());
  const topTracks    = getTopTracks(3);
  const totalTime    = getTotalListeningTime();
  const recent       = getRecentSessions(5);
  const hasData      = recent.length > 0;

  const moodEmoji: Record<string, string> = {
    energetic: '⚡', chill: '🌊', nostalgic: '💭', mixed: '🎵',
  };

  const cardStyle = (accent: string) => ({
    borderRadius: '7px',
    padding: '6px 8px',
    marginBottom: '5px',
    background: c.isClassic ? accent + '18' : accent + '30',
    border: `1px solid ${accent}44`,
  });

  const labelStyle: React.CSSProperties = {
    fontSize: '8.5px',
    color: c.itemSub,
  };

  const valueStyle: React.CSSProperties = {
    fontSize: '10px',
    fontWeight: 700,
    color: c.itemText,
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header */}
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Time Capsule</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>Listening History</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 8px' }}>
        {!hasData ? (
          /* Empty state */
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '6px' }}>
            <div style={{ fontSize: '28px' }}>🕐</div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: c.itemText, textAlign: 'center' }}>
              Start Your Journey
            </div>
            <div style={{ fontSize: '9px', color: c.itemSub, textAlign: 'center', lineHeight: 1.4 }}>
              Play tracks to build your listening history
            </div>
            <div style={{ fontSize: '9px', color: c.footerText, textAlign: 'center', lineHeight: 1.6 }}>
              📊 Stats · 🎵 Patterns · 💫 Memories
            </div>
          </div>
        ) : (
          <>
            {/* Today's stats */}
            {todayStats && (
              <div style={cardStyle('#4466cc')}>
                <div style={{ fontSize: '9px', fontWeight: 700, color: c.itemText, marginBottom: '4px' }}>
                  Today {moodEmoji[todayStats.mood] ?? '🎵'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                  <div>
                    <div style={labelStyle}>Listening Time</div>
                    <div style={valueStyle}>{todayStats.totalListeningTime} min</div>
                  </div>
                  <div>
                    <div style={labelStyle}>Tracks</div>
                    <div style={valueStyle}>{todayStats.tracksPlayed}</div>
                  </div>
                </div>
                {todayStats.topTrack && (
                  <div style={{ marginTop: '4px' }}>
                    <div style={labelStyle}>Top track</div>
                    <div style={{ ...valueStyle, fontSize: '9px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {todayStats.topTrack}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* On this day */}
            {onThisDay.length > 0 && (
              <div style={cardStyle('#8844cc')}>
                <div style={{ fontSize: '9px', fontWeight: 700, color: c.itemText, marginBottom: '3px' }}>
                  📅 On This Day
                </div>
                {onThisDay.slice(0, 2).map(s => (
                  <div key={s.id} style={{ marginBottom: '2px' }}>
                    <div style={{ fontSize: '9.5px', fontWeight: 600, color: c.itemText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {s.trackTitle}
                    </div>
                    <div style={{ fontSize: '8.5px', color: c.itemSub }}>
                      {s.artist} · {new Date(s.timestamp).getFullYear()}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Top tracks */}
            {topTracks.length > 0 && (
              <div style={cardStyle('#22aa66')}>
                <div style={{ fontSize: '9px', fontWeight: 700, color: c.itemText, marginBottom: '3px' }}>
                  🔥 Most Played
                </div>
                {topTracks.map((t, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: c.itemSub, width: '12px' }}>{i + 1}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 600, color: c.itemText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {t.trackTitle}
                      </div>
                    </div>
                    <span style={{ fontSize: '8.5px', fontWeight: 700, color: c.itemSub }}>{t.playCount}×</span>
                  </div>
                ))}
              </div>
            )}

            {/* Lifetime */}
            <div style={cardStyle('#cc8822')}>
              <div style={{ fontSize: '9px', fontWeight: 700, color: c.itemText, marginBottom: '4px' }}>✨ Lifetime</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                <div>
                  <div style={labelStyle}>Total</div>
                  <div style={valueStyle}>{totalTime} min</div>
                </div>
                <div>
                  <div style={labelStyle}>Sessions</div>
                  <div style={valueStyle}>{recent.length}</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div style={{ padding: '3px 8px', background: c.footerBg, borderTop: `1px solid ${c.border}` }}>
        <span style={{ fontSize: '8.5px', color: c.footerText }}>
          Nostalgia Engine · {totalTime}min logged
        </span>
      </div>
    </div>
  );
}