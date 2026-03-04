import React, { useEffect, useState } from 'react';
import { Music, Disc3, Radio, Palette, Headphones, Play, List } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [fadeOut, setFadeOut] = useState(false);
  const [demoTab, setDemoTab] = useState<'menu' | 'music' | 'nowPlaying'>('menu');

  const handleStart = () => {
    setFadeOut(true);
    setTimeout(onComplete, 500);
  };

  // Auto-cycle through demo tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setDemoTab(prev => {
        if (prev === 'menu') return 'music';
        if (prev === 'music') return 'nowPlaying';
        return 'menu';
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Disc3, text: 'Click Wheel Navigation' },
    { icon: Music, text: '25 Demo Tracks' },
    { icon: Radio, text: 'Web Audio Visualizer' },
    { icon: Palette, text: '12 Stunning Colors' },
  ];

  const menuItems = ['Music', 'Visualizer', 'Now Playing', 'Time Capsule', 'Settings'];
  const musicTracks = ['Midnight Dreams', 'Neon Lights', 'Electric Feel', 'Cosmic Journey', 'Synthwave Sunset'];

  return (
    <div 
      className={`h-full flex flex-col items-center justify-center bg-gradient-to-br from-cyan-100 via-fuchsia-100 via-yellow-100 to-cyan-100 text-gray-900 transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      } overflow-hidden relative`}
      style={{
        background: 'linear-gradient(135deg, rgba(6,182,212,0.2) 0%, rgba(217,70,239,0.2) 33%, rgba(250,204,21,0.2) 66%, rgba(6,182,212,0.2) 100%)',
      }}
    >
      {/* Animated glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-200/20 via-fuchsia-200/20 to-yellow-200/20 animate-pulse" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Section */}
        <div className="mb-4" style={{ filter: 'drop-shadow(0 0 20px rgba(217,70,239,0.4))' }}>
          <Headphones className="w-16 h-16" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-bold tracking-wider mb-2 bg-gradient-to-r from-cyan-600 via-fuchsia-600 to-yellow-600 bg-clip-text text-transparent">
          REPLAY™
        </h1>
        <p className="text-lg tracking-widest opacity-90 mb-2">NEOPOD</p>
        <p className="text-xs opacity-60 mb-6">Multi-Dimensional Glow Edition</p>

        {/* Interactive Demo Preview */}
        <div className="mb-6 w-80 h-64 bg-white/40 backdrop-blur-sm border-2 border-white/60 rounded-3xl shadow-2xl overflow-hidden" style={{
          boxShadow: '0 0 60px rgba(6,182,212,0.3), 0 0 100px rgba(217,70,239,0.2), 0 0 140px rgba(250,204,21,0.1)'
        }}>
          {/* Demo Tab Indicators */}
          <div className="flex justify-center gap-2 p-2 bg-white/30 backdrop-blur-sm border-b border-white/40">
            {[
              { id: 'menu', icon: List, label: 'Menu' },
              { id: 'music', icon: Music, label: 'Music' },
              { id: 'nowPlaying', icon: Play, label: 'Now Playing' }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setDemoTab(tab.id as any)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    demoTab === tab.id 
                      ? 'bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-yellow-500 text-white shadow-lg' 
                      : 'bg-white/50 text-gray-700 hover:bg-white/70'
                  }`}
                >
                  <Icon className="w-3 h-3 inline mr-1" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Demo Content */}
          <div className="p-4">
            {demoTab === 'menu' && (
              <div className="space-y-2">
                <div className="text-sm font-bold mb-3 opacity-70">Main Menu</div>
                {menuItems.map((item, idx) => (
                  <div 
                    key={item}
                    className={`px-3 py-2 rounded-lg ${
                      idx === 0 ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-semibold' : 'bg-white/50'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}

            {demoTab === 'music' && (
              <div className="space-y-2">
                <div className="text-sm font-bold mb-3 opacity-70">Music Library</div>
                {musicTracks.map((track, idx) => (
                  <div 
                    key={track}
                    className={`px-3 py-2 rounded-lg ${
                      idx === 0 ? 'bg-gradient-to-r from-fuchsia-500 to-yellow-500 text-white font-semibold' : 'bg-white/50'
                    }`}
                  >
                    <div className="text-sm">{track}</div>
                    <div className="text-xs opacity-60">Various Artists</div>
                  </div>
                ))}
              </div>
            )}

            {demoTab === 'nowPlaying' && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 via-fuchsia-400 to-yellow-400 rounded-2xl mb-4 shadow-lg" style={{
                  boxShadow: '0 0 40px rgba(217,70,239,0.4)'
                }} />
                <div className="text-center">
                  <div className="font-bold">Midnight Dreams</div>
                  <div className="text-sm opacity-60">Synthwave Collection</div>
                  <div className="mt-3 flex items-center gap-2 justify-center">
                    <div className="w-24 h-1 bg-white/30 rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500" />
                    </div>
                    <span className="text-xs opacity-60">1:23</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feature Summary Box */}
        <div className="bg-white/40 backdrop-blur-sm border-2 border-white/60 rounded-2xl p-5 max-w-xs mx-4 shadow-2xl mb-6">
          <h2 className="text-sm font-semibold mb-3 text-center opacity-90 tracking-wide">
            NOSTALGIA-POWERED MUSIC EXPERIENCE
          </h2>
          <div className="space-y-2.5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 opacity-80" strokeWidth={2} />
                  <span className="text-xs opacity-90">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <button
          onClick={handleStart}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-yellow-500 hover:from-cyan-600 hover:via-fuchsia-600 hover:to-yellow-600 text-white rounded-full font-semibold tracking-wide transition-all duration-300 hover:scale-105 shadow-lg"
          style={{
            boxShadow: '0 0 30px rgba(217,70,239,0.4), 0 10px 30px rgba(0,0,0,0.2)'
          }}
        >
          Start Experience
        </button>
        <div className="mt-4 text-xs opacity-50">
          or press any button
        </div>
      </div>
    </div>
  );
}