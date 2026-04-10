import React, { useEffect, useRef } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useScreenColors, fmt } from './ScreenUtils.tsx';

export function VisualizerScreen() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const animRef     = useRef<number>(0);
  const { analyserNode, isPlaying, currentTrack } = useMusicPlayer();
  const c = useScreenColors();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Proper hi-DPI sizing
    const resize = () => {
      const { offsetWidth: w, offsetHeight: h } = canvas;
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();

    const BUF = 64;
    const data = new Uint8Array(BUF);
    let t = 0;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;

      // Background
      ctx.fillStyle = c.isClassic ? '#e8e8e0' : '#0a0e1a';
      ctx.fillRect(0, 0, W, H);

      // Get or simulate frequency data
      if (analyserNode && isPlaying) {
        analyserNode.getByteFrequencyData(data);
      } else {
        for (let i = 0; i < BUF; i++) {
          if (isPlaying) {
            // Animated mock bars
            data[i] = Math.max(
              0,
              Math.round(
                120 + Math.sin(t * 0.04 + i * 0.35) * 70 +
                Math.sin(t * 0.09 + i * 0.15) * 40 +
                (Math.random() - 0.5) * 25
              )
            );
          } else {
            // Flat idle line
            data[i] = Math.round(4 + Math.sin(i * 0.5) * 3);
          }
        }
      }
      t++;

      const barW = W / BUF;
      for (let i = 0; i < BUF; i++) {
        const barH = (data[i] / 255) * H * 0.85;
        const hue  = Math.round((i / BUF) * 300 + (c.isClassic ? 180 : 160));
        const sat  = c.isClassic ? 65 : 85;
        const lit  = c.isClassic ? 45 : 58;

        ctx.fillStyle = `hsl(${hue},${sat}%,${lit}%)`;
        ctx.fillRect(
          Math.round(i * barW),
          Math.round(H - barH),
          Math.max(1, Math.round(barW - 1)),
          Math.round(barH)
        );
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, [analyserNode, isPlaying, c.isClassic]);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: c.bg }}>
      {/* Header */}
      <div style={{ background: c.headerBg, padding: '4px 8px 5px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: c.headerText }}>Visualizer</div>
        <div style={{ fontSize: '9px', color: c.headerSub }}>
          {isPlaying ? '▶ Now Playing' : '⏸ Paused'}
        </div>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        />
      </div>

      {/* Track info */}
      {currentTrack && (
        <div style={{
          padding: '4px 8px',
          borderTop: `1px solid ${c.border}`,
          background: c.footerBg,
          textAlign: 'center',
          flexShrink: 0,
        }}>
          <div style={{
            fontSize: '10px', fontWeight: 600, color: c.itemText,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {currentTrack.title}
          </div>
          <div style={{ fontSize: '8.5px', color: c.itemSub }}>{currentTrack.artist}</div>
        </div>
      )}
    </div>
  );
}