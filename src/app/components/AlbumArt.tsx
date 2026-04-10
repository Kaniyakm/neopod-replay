import React from 'react';
import { Track } from '../data/mockTracks';

interface AlbumArtProps {
  track: Track;
  size?: number;
  className?: string;
}

export function AlbumArt({ track, size = 80, className = '' }: AlbumArtProps) {
  // Use the pre-generated data URI from mockTracks
  if (track.albumArt) {
    return (
      <img
        src={track.albumArt}
        alt={track.album}
        width={size}
        height={size}
        className={className}
        style={{ objectFit: 'cover', display: 'block' }}
        draggable={false}
      />
    );
  }

  // Fallback: inline SVG
  const letter = track.title.charAt(0);
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width={size} height={size} fill={track.color ?? '#4466cc'} />
      <text
        x={size / 2}
        y={size / 2 + size * 0.14}
        textAnchor="middle"
        fontSize={size * 0.38}
        fontWeight="bold"
        fill="rgba(255,255,255,0.9)"
        fontFamily="sans-serif"
      >
        {letter}
      </text>
    </svg>
  );
}