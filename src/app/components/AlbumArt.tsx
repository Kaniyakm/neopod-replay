import React, { useState } from 'react';
import { Disc } from 'lucide-react';

interface AlbumArtProps {
  src: string;
  alt: string;
  className?: string;
}

export function AlbumArt({ src, alt, className = '' }: AlbumArtProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center ${className}`}>
        <Disc className="w-1/2 h-1/2 text-gray-500 opacity-50" />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
}
