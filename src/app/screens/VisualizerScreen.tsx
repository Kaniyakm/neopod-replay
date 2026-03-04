import React, { useEffect, useRef } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useTheme } from '../contexts/ThemeContext';

export function VisualizerScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const { analyserNode, isPlaying, currentTrack } = useMusicPlayer();
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const bufferLength = 128;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      // Clear canvas
      ctx.fillStyle = isClassic ? '#f0f4f8' : '#1e293b';
      ctx.fillRect(0, 0, width, height);

      // Get frequency data if available
      if (analyserNode && isPlaying) {
        analyserNode.getByteFrequencyData(dataArray);
      } else {
        // Generate mock data for demo
        for (let i = 0; i < bufferLength; i++) {
          if (isPlaying) {
            dataArray[i] = Math.random() * 255 * 0.5 + Math.sin(Date.now() / 200 + i / 10) * 80;
          } else {
            dataArray[i] = 0;
          }
        }
      }

      // Draw bars
      const barWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * height * 0.8;
        
        // Color gradient based on frequency
        const hue = (i / bufferLength) * 360;
        if (isClassic) {
          ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
        } else {
          ctx.fillStyle = `hsl(${hue}, 85%, 60%)`;
        }
        
        // Draw bar from bottom
        ctx.fillRect(
          x,
          height - barHeight,
          barWidth - 1,
          barHeight
        );

        x += barWidth;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analyserNode, isPlaying, isClassic]);

  return (
    <div className={`h-full flex flex-col ${isClassic ? 'text-gray-900' : 'text-white'}`}>
      {/* Header */}
      <div className={`px-4 py-2 border-b ${isClassic ? 'border-gray-200 bg-gradient-to-b from-blue-100 to-blue-50' : 'border-slate-600 bg-gradient-to-b from-slate-600 to-slate-700'}`}>
        <h1 className="text-sm font-bold">Visualizer</h1>
        <p className={`text-xs ${isClassic ? 'text-gray-600' : 'text-gray-300'}`}>
          {isPlaying ? 'Now Playing' : 'Paused'}
        </p>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative overflow-hidden">
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
      </div>

      {/* Track Info */}
      {currentTrack && (
        <div className={`px-4 py-2 border-t text-center ${isClassic ? 'border-gray-200' : 'border-slate-600'}`}>
          <div className="text-xs font-semibold truncate">{currentTrack.title}</div>
          <div className={`text-xs truncate ${isClassic ? 'text-gray-600' : 'text-gray-400'}`}>
            {currentTrack.artist}
          </div>
        </div>
      )}
    </div>
  );
}
