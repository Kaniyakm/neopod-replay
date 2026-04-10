import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar then call onComplete
    const start = Date.now();
    const duration = 1800;
    let raf: number;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 150);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      style={{
        width: '100%', height: '100%',
        background: '#f0f0e8',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
      }}
    >
      {/* Apple-style music note icon */}
      <div style={{ fontSize: '36px', lineHeight: 1 }}>🎵</div>

      <div
        style={{
          fontSize: '18px',
          fontWeight: 800,
          letterSpacing: '-0.5px',
          color: '#222',
          fontFamily: 'Helvetica Neue, sans-serif',
        }}
      >
        iPod
      </div>

      <div
        style={{
          fontSize: '10px',
          letterSpacing: '3px',
          color: '#666',
          fontFamily: 'Helvetica Neue, sans-serif',
          fontWeight: 300,
          marginTop: '-4px',
        }}
      >
        nano
      </div>

      {/* Loading bar */}
      <div
        style={{
          width: '72px', height: '3px',
          background: '#ccc',
          borderRadius: '2px',
          overflow: 'hidden',
          marginTop: '8px',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: '#888',
            borderRadius: '2px',
            transition: 'width 0.05s linear',
          }}
        />
      </div>
    </div>
  );
}