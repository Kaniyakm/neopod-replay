import React, { useRef, useState, useCallback } from 'react';
import { useMusicPlayer } from '../contexts/MusicPlayerContext';
import { useTheme } from '../contexts/ThemeContext';

interface ScrollWheelProps {
  onScroll: (direction: 'up' | 'down') => void;
  onSelect: () => void;
  onMenu: () => void;
}

const ROTATION_THRESHOLD = 0.13; // radians (~7.5°) per scroll tick

export function ScrollWheel({ onScroll, onSelect, onMenu }: ScrollWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const lastAngleRef = useRef(0);
  const accumulatorRef = useRef(0);
  const { isPlaying, togglePlayPause, nextTrack, previousTrack } = useMusicPlayer();
  const { colorStyle } = useTheme();

  const getAngle = useCallback((clientX: number, clientY: number): number => {
    if (!wheelRef.current) return 0;
    const { left, top, width, height } = wheelRef.current.getBoundingClientRect();
    return Math.atan2(clientY - (top + height / 2), clientX - (left + width / 2));
  }, []);

  // Normalize angle delta across the ±π discontinuity
  const normalizeDelta = (delta: number): number => {
    if (delta > Math.PI) return delta - 2 * Math.PI;
    if (delta < -Math.PI) return delta + 2 * Math.PI;
    return delta;
  };

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest('button, [data-wheel-btn]')) return;
      isScrollingRef.current = true;
      accumulatorRef.current = 0;
      lastAngleRef.current = getAngle(e.clientX, e.clientY);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      e.preventDefault();
    },
    [getAngle]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isScrollingRef.current) return;
      const cur = getAngle(e.clientX, e.clientY);
      const delta = normalizeDelta(cur - lastAngleRef.current);
      accumulatorRef.current += delta;

      if (Math.abs(accumulatorRef.current) >= ROTATION_THRESHOLD) {
        onScroll(accumulatorRef.current > 0 ? 'down' : 'up');
        accumulatorRef.current = 0;
      }
      lastAngleRef.current = cur;
      e.preventDefault();
    },
    [getAngle, onScroll]
  );

  const handlePointerUp = useCallback(() => {
    isScrollingRef.current = false;
    accumulatorRef.current = 0;
  }, []);

  const labelColor = colorStyle.labelColor;

  return (
    <div className="relative" style={{ width: '128px', height: '128px' }}>
      {/* Wheel ring */}
      <div
        ref={wheelRef}
        className="absolute inset-0 rounded-full select-none touch-none"
        style={{
          background: colorStyle.wheelGradient,
          boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.35), inset 0 -2px 4px rgba(255,255,255,0.2), 0 2px 5px rgba(0,0,0,0.25)',
          cursor: 'pointer',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />

      {/* MENU – top */}
      <button
        data-wheel-btn
        onClick={onMenu}
        className="absolute flex flex-col items-center justify-center focus:outline-none"
        style={{
          top: '6px', left: '50%', transform: 'translateX(-50%)',
          width: '40px', height: '28px',
          color: labelColor, fontSize: '8px', fontWeight: 700, letterSpacing: '0.06em',
          background: 'transparent', border: 'none', cursor: 'pointer',
          lineHeight: 1,
        }}
        aria-label="Menu"
      >
        MENU
      </button>

      {/* PREVIOUS – left */}
      <button
        data-wheel-btn
        onClick={previousTrack}
        className="absolute flex items-center justify-center focus:outline-none"
        style={{
          left: '4px', top: '50%', transform: 'translateY(-50%)',
          width: '30px', height: '30px',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: labelColor,
        }}
        aria-label="Previous track"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polygon points="12,2 5,8 12,14" fill={labelColor} />
          <rect x="2" y="2" width="2.5" height="12" rx="1" fill={labelColor} />
        </svg>
      </button>

      {/* NEXT – right */}
      <button
        data-wheel-btn
        onClick={nextTrack}
        className="absolute flex items-center justify-center focus:outline-none"
        style={{
          right: '4px', top: '50%', transform: 'translateY(-50%)',
          width: '30px', height: '30px',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: labelColor,
        }}
        aria-label="Next track"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polygon points="4,2 11,8 4,14" fill={labelColor} />
          <rect x="11.5" y="2" width="2.5" height="12" rx="1" fill={labelColor} />
        </svg>
      </button>

      {/* PLAY/PAUSE – bottom */}
      <button
        data-wheel-btn
        onClick={togglePlayPause}
        className="absolute flex items-center justify-center focus:outline-none"
        style={{
          bottom: '5px', left: '50%', transform: 'translateX(-50%)',
          width: '36px', height: '28px',
          background: 'transparent', border: 'none', cursor: 'pointer',
        }}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="4" height="12" rx="1" fill={labelColor} />
            <rect x="10" y="2" width="4" height="12" rx="1" fill={labelColor} />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <polygon points="3,1 14,8 3,15" fill={labelColor} />
          </svg>
        )}
      </button>

      {/* CENTER SELECT button */}
      <button
        onClick={onSelect}
        className="absolute focus:outline-none"
        style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '50px', height: '50px',
          borderRadius: '50%',
          background: colorStyle.centerGradient,
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -1px 3px rgba(0,0,0,0.25), 0 2px 5px rgba(0,0,0,0.3)',
          border: 'none',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'transform 0.08s',
        }}
        onMouseDown={e => (e.currentTarget.style.transform = 'translate(-50%,-50%) scale(0.94)')}
        onMouseUp={e => (e.currentTarget.style.transform = 'translate(-50%,-50%) scale(1)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'translate(-50%,-50%) scale(1)')}
        aria-label="Select"
      />
    </div>
  );
}