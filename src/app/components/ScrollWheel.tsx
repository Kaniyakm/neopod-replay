import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Menu } from 'lucide-react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';

interface ScrollWheelProps {
  onScroll: (direction: 'up' | 'down') => void;
  onSelect: () => void;
  onMenu: () => void;
}

export function ScrollWheel({ onScroll, onSelect, onMenu }: ScrollWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const lastAngleRef = useRef<number>(0);
  const accumulatorRef = useRef<number>(0);
  const { isPlaying, togglePlayPause, nextTrack, previousTrack } = useMusicPlayer();

  const ROTATION_THRESHOLD = 0.12; // Slightly more sensitive

  const calculateAngle = useCallback((clientX: number, clientY: number): number => {
    if (!wheelRef.current) return 0;
    
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate angle using atan2
    const angle = Math.atan2(clientY - centerY, clientX - centerX);
    return angle;
  }, []);

  const normalizeAngleDelta = (delta: number): number => {
    // Normalize angle crossing from 359° to 0° (π to -π)
    if (delta > Math.PI) {
      return delta - 2 * Math.PI;
    } else if (delta < -Math.PI) {
      return delta + 2 * Math.PI;
    }
    return delta;
  };

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    // Only track on the wheel area, not the buttons
    if ((e.target as HTMLElement).closest('button')) return;
    
    setIsScrolling(true);
    const angle = calculateAngle(e.clientX, e.clientY);
    lastAngleRef.current = angle;
    accumulatorRef.current = 0;
    
    // Capture pointer for smooth tracking
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [calculateAngle]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isScrolling) return;

    const currentAngle = calculateAngle(e.clientX, e.clientY);
    let delta = currentAngle - lastAngleRef.current;
    
    // Normalize the delta
    delta = normalizeAngleDelta(delta);
    
    // Accumulate rotation
    accumulatorRef.current += delta;
    
    // Check if threshold exceeded
    if (Math.abs(accumulatorRef.current) >= ROTATION_THRESHOLD) {
      const direction = accumulatorRef.current > 0 ? 'down' : 'up';
      onScroll(direction);
      
      // Play subtle click sound (would be actual audio in production)
      playClickSound();
      
      // Reset accumulator
      accumulatorRef.current = 0;
    }
    
    lastAngleRef.current = currentAngle;
  }, [isScrolling, calculateAngle, onScroll]);

  const handlePointerUp = useCallback(() => {
    setIsScrolling(false);
    accumulatorRef.current = 0;
  }, []);

  const playClickSound = () => {
    // In production, this would play a subtle click sound
    // For now, we'll just add a visual feedback
    if (wheelRef.current) {
      wheelRef.current.style.transform = 'scale(0.98)';
      setTimeout(() => {
        if (wheelRef.current) {
          wheelRef.current.style.transform = 'scale(1)';
        }
      }, 50);
    }
  };

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Scroll Wheel Ring */}
      <div
        ref={wheelRef}
        className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 shadow-inner cursor-pointer select-none touch-none transition-transform duration-100"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2)'
        }}
      >
        {/* Tactile texture lines */}
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-30">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-full w-px bg-gray-400"
              style={{
                left: '50%',
                transformOrigin: 'center',
                transform: `rotate(${i * 6}deg) translateX(-50%)`
              }}
            />
          ))}
        </div>
      </div>

      {/* Center Button Area */}
      <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-gray-50 to-gray-200 shadow-lg flex items-center justify-center">
        <button
          onClick={onSelect}
          className="w-full h-full rounded-full hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Select"
        >
          <span className="text-xs text-gray-600 font-semibold">SELECT</span>
        </button>
      </div>

      {/* Control Buttons */}
      {/* Menu Button - Top */}
      <button
        onClick={onMenu}
        className="absolute top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full hover:bg-white/50 transition-colors flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400 z-20"
        aria-label="Menu"
      >
        <Menu className="w-5 h-5 text-gray-700" />
        <span className="text-[9px] text-gray-600 font-semibold mt-0.5">MENU</span>
      </button>

      {/* Play/Pause Button - Bottom */}
      <button
        onClick={togglePlayPause}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full hover:bg-white/50 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400 z-20"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 text-gray-700 fill-gray-700" />
        ) : (
          <Play className="w-5 h-5 text-gray-700 fill-gray-700" />
        )}
      </button>

      {/* Previous Button - Left */}
      <button
        onClick={previousTrack}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full hover:bg-white/50 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400 z-20"
        aria-label="Previous Track"
      >
        <SkipBack className="w-5 h-5 text-gray-700 fill-gray-700" />
      </button>

      {/* Next Button - Right */}
      <button
        onClick={nextTrack}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full hover:bg-white/50 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400 z-20"
        aria-label="Next Track"
      >
        <SkipForward className="w-5 h-5 text-gray-700 fill-gray-700" />
      </button>
    </div>
  );
}