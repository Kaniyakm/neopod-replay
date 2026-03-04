import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useListeningHistory } from '../contexts/ListeningHistoryContext';
import { Clock, Calendar, TrendingUp, Music, Sparkles, Heart } from 'lucide-react';

export function TimeCapsuleScreen() {
  const { theme } = useTheme();
  const isClassic = theme === 'classic';
  const { 
    getOnThisDay, 
    getDailyStats, 
    getTopTracks, 
    getTotalListeningTime,
    getRecentSessions 
  } = useListeningHistory();

  const [selectedTab, setSelectedTab] = useState<'today' | 'week' | 'all'>('today');
  const onThisDay = getOnThisDay();
  const todayStats = getDailyStats(new Date());
  const topTracks = getTopTracks(5);
  const totalTime = getTotalListeningTime();
  const recentSessions = getRecentSessions(10);

  const hasData = recentSessions.length > 0;

  const getMoodEmoji = (mood?: 'energetic' | 'chill' | 'nostalgic' | 'mixed') => {
    switch (mood) {
      case 'energetic': return '⚡';
      case 'chill': return '🌊';
      case 'nostalgic': return '💭';
      case 'mixed': return '🎵';
      default: return '🎵';
    }
  };

  if (!hasData) {
    return (
      <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
        {/* Header */}
        <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
          <h1 className="text-lg font-bold">Time Capsule</h1>
          <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Listening History</p>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <Clock className={`w-16 h-16 mx-auto ${isClassic ? 'text-gray-400' : 'text-gray-600'}`} />
            <div>
              <h2 className="font-bold text-lg mb-2">Start Your Journey</h2>
              <p className={`text-sm ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
                Play some tracks to start
              </p>
              <p className={`text-sm ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
                building your listening history
              </p>
            </div>
            <div className={`text-xs ${isClassic ? 'text-gray-500' : 'text-gray-500'} mt-4`}>
              <div>📊 Track your stats</div>
              <div>🎵 Discover patterns</div>
              <div>💫 Relive memories</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
          AI Nostalgia Engine Active
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-lg font-bold">Time Capsule</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>Your Musical Journey</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {/* Today's Stats */}
        {todayStats && (
          <div className={`rounded-lg p-3 ${isClassic ? 'bg-blue-50 border border-blue-200' : 'bg-slate-700/50 border border-slate-600'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="font-bold text-sm">Today's Vibe {getMoodEmoji(todayStats.mood)}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className={isClassic ? 'text-gray-600' : 'text-gray-400'}>Listening Time</div>
                <div className="font-bold">{todayStats.totalListeningTime} min</div>
              </div>
              <div>
                <div className={isClassic ? 'text-gray-600' : 'text-gray-400'}>Tracks Played</div>
                <div className="font-bold">{todayStats.tracksPlayed}</div>
              </div>
            </div>
            {todayStats.topTrack && (
              <div className="mt-2 text-xs">
                <div className={isClassic ? 'text-gray-600' : 'text-gray-400'}>Top Track</div>
                <div className="font-semibold truncate">{todayStats.topTrack}</div>
              </div>
            )}
          </div>
        )}

        {/* On This Day */}
        {onThisDay.length > 0 && (
          <div className={`rounded-lg p-3 ${isClassic ? 'bg-purple-50 border border-purple-200' : 'bg-purple-900/20 border border-purple-700'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4" />
              <span className="font-bold text-sm">On This Day 📅</span>
            </div>
            <div className="space-y-2">
              {onThisDay.slice(0, 3).map((session) => (
                <div key={session.id} className="text-xs">
                  <div className="font-semibold truncate">{session.trackTitle}</div>
                  <div className={`${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
                    {session.artist} • {new Date(session.timestamp).getFullYear()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top Tracks */}
        {topTracks.length > 0 && (
          <div className={`rounded-lg p-3 ${isClassic ? 'bg-green-50 border border-green-200' : 'bg-green-900/20 border border-green-700'}`}>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span className="font-bold text-sm">Most Played 🔥</span>
            </div>
            <div className="space-y-2">
              {topTracks.slice(0, 5).map((track, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <div className="font-bold text-lg w-6">{idx + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{track.trackTitle}</div>
                    <div className={`${isClassic ? 'text-gray-600' : 'text-gray-400'} truncate`}>
                      {track.artist}
                    </div>
                  </div>
                  <div className="text-xs font-bold">{track.playCount}×</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Total Stats */}
        <div className={`rounded-lg p-3 ${isClassic ? 'bg-amber-50 border border-amber-200' : 'bg-amber-900/20 border border-amber-700'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4" />
            <span className="font-bold text-sm">Lifetime Stats ✨</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className={isClassic ? 'text-gray-600' : 'text-gray-400'}>Total Listening</div>
              <div className="font-bold">{totalTime} minutes</div>
            </div>
            <div>
              <div className={isClassic ? 'text-gray-600' : 'text-gray-400'}>Sessions</div>
              <div className="font-bold">{recentSessions.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 border-t text-xs text-center ${isClassic ? 'border-gray-200 text-gray-500' : 'border-slate-600 text-gray-400'}`}>
        AI Nostalgia Engine • {totalTime}min logged
      </div>
    </div>
  );
}