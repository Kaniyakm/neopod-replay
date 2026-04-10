import { Track } from './mockTracks';

export interface SmartPlaylist {
  id: string;
  name: string;
  description: string;
  emoji: string;
  mood: 'energetic' | 'chill' | 'nostalgic' | 'party' | 'mixed';
  era?: string;
  tracks: Track[];
}

export function generateSmartPlaylists(allTracks: Track[]): SmartPlaylist[] {
  return [
    {
      id: 'p1',
      name: 'Top Synthwave',
      description: 'Retro-futuristic electronic beats',
      emoji: '🌆',
      mood: 'energetic',
      tracks: allTracks.filter(t => t.genre === 'Synthwave'),
    },
    {
      id: 'p2',
      name: 'Ambient Journey',
      description: 'Deep atmospheric soundscapes',
      emoji: '🌌',
      mood: 'chill',
      tracks: allTracks.filter(t => t.genre === 'Ambient'),
    },
    {
      id: 'p3',
      name: 'Chill Electronic',
      description: 'Smooth electronic vibes',
      emoji: '🎛️',
      mood: 'chill',
      tracks: allTracks.filter(t =>
        ['Electronic', 'Electropop', 'Indie Electronic'].includes(t.genre)
      ),
    },
    {
      id: 'p4',
      name: 'Dream Pop Mix',
      description: 'Hazy, dreamy guitar-driven pop',
      emoji: '💭',
      mood: 'nostalgic',
      tracks: allTracks.filter(t => t.genre === 'Dream Pop'),
    },
    {
      id: 'p5',
      name: 'Techno Beats',
      description: 'Hard-hitting club techno',
      emoji: '🔊',
      mood: 'party',
      tracks: allTracks.filter(t => t.genre === 'Techno'),
    },
    {
      id: 'p6',
      name: 'Alt & Indie',
      description: 'Guitar-driven alt rock and indie',
      emoji: '🎸',
      mood: 'energetic',
      tracks: allTracks.filter(t =>
        ['Alt Rock', 'Indie', 'Indie Electronic'].includes(t.genre)
      ),
    },
    {
      id: 'p7',
      name: '2023 Releases',
      description: 'Fresh tracks from this year',
      emoji: '📅',
      mood: 'mixed',
      era: '2023',
      tracks: allTracks.filter(t => t.year === 2023),
    },
    {
      id: 'p8',
      name: 'All Tracks',
      description: 'Your complete music library',
      emoji: '🎵',
      mood: 'mixed',
      tracks: allTracks,
    },
  ];
}

// Static export for components that don't have access to the full track list
export const smartPlaylists: SmartPlaylist[] = generateSmartPlaylists(
  // Lazy import-safe empty array fallback — real data injected via generateSmartPlaylists()
  []
);