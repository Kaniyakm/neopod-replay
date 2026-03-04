import { Track } from './mockTracks';

export interface SmartPlaylist {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tracks: Track[];
  mood: 'energetic' | 'chill' | 'nostalgic' | 'party';
  era?: string;
}

export function generateSmartPlaylists(allTracks: Track[]): SmartPlaylist[] {
  return [
    {
      id: 'school-bus-2009',
      name: '2009 School Bus Vibes',
      description: 'Those endless bus rides home',
      emoji: '🚌',
      mood: 'nostalgic',
      era: '2009',
      tracks: allTracks.filter(t => 
        t.year <= 2009 && (t.mood === 'nostalgic' || t.mood === 'energetic')
      ).slice(0, 8)
    },
    {
      id: 'summer-2012',
      name: 'Summer 2012 Energy',
      description: 'Beach days and late nights',
      emoji: '☀️',
      mood: 'energetic',
      era: '2012',
      tracks: allTracks.filter(t => 
        t.year <= 2012 && t.mood === 'energetic'
      ).slice(0, 10)
    },
    {
      id: 'after-school',
      name: 'After School Throwbacks',
      description: 'Walking home, earbuds in',
      emoji: '🎒',
      mood: 'chill',
      tracks: allTracks.filter(t => 
        t.mood === 'chill' || t.mood === 'nostalgic'
      ).slice(0, 12)
    },
    {
      id: 'myspace-era',
      name: 'MySpace Era Anthems',
      description: 'Top 8 soundtrack',
      emoji: '💿',
      mood: 'nostalgic',
      era: '2006-2009',
      tracks: allTracks.filter(t => 
        t.year >= 2006 && t.year <= 2009
      ).slice(0, 8)
    },
    {
      id: 'midnight-drive',
      name: 'Midnight Drive Mix',
      description: 'City lights and empty roads',
      emoji: '🌙',
      mood: 'chill',
      tracks: allTracks.filter(t => 
        t.mood === 'chill'
      ).slice(0, 10)
    },
    {
      id: 'party-starter',
      name: 'Party Starter Pack',
      description: 'Turn up the energy',
      emoji: '🎉',
      mood: 'party',
      tracks: allTracks.filter(t => 
        t.mood === 'energetic'
      ).slice(0, 15)
    },
    {
      id: 'study-session',
      name: 'Study Session Classics',
      description: 'Focus mode activated',
      emoji: '📚',
      mood: 'chill',
      tracks: allTracks.filter(t => 
        t.mood === 'chill'
      ).slice(0, 20)
    },
    {
      id: 'throwback-thursday',
      name: 'Throwback Thursday',
      description: 'Every week needs this',
      emoji: '⏮️',
      mood: 'nostalgic',
      tracks: allTracks.filter(t => 
        t.year < 2015
      ).slice(0, 12)
    }
  ];
}

// Export pre-generated playlists for static usage (without track data)
export const smartPlaylists: Omit<SmartPlaylist, 'tracks'>[] = [
  {
    id: 'school-bus-2009',
    name: '2009 School Bus Vibes',
    description: 'Those endless bus rides home',
    emoji: '🚌',
    mood: 'nostalgic',
    era: '2009'
  },
  {
    id: 'summer-2012',
    name: 'Summer 2012 Energy',
    description: 'Beach days and late nights',
    emoji: '☀️',
    mood: 'energetic',
    era: '2012'
  },
  {
    id: 'after-school',
    name: 'After School Throwbacks',
    description: 'Walking home, earbuds in',
    emoji: '🎒',
    mood: 'chill'
  },
  {
    id: 'myspace-era',
    name: 'MySpace Era Anthems',
    description: 'Top 8 soundtrack',
    emoji: '💿',
    mood: 'nostalgic',
    era: '2006-2009'
  },
  {
    id: 'midnight-drive',
    name: 'Midnight Drive Mix',
    description: 'City lights and empty roads',
    emoji: '🌙',
    mood: 'chill'
  },
  {
    id: 'party-starter',
    name: 'Party Starter Pack',
    description: 'Turn up the energy',
    emoji: '🎉',
    mood: 'party'
  },
  {
    id: 'study-session',
    name: 'Study Session Classics',
    description: 'Focus mode activated',
    emoji: '📚',
    mood: 'chill'
  },
  {
    id: 'throwback-thursday',
    name: 'Throwback Thursday',
    description: 'Every week needs this',
    emoji: '⏮️',
    mood: 'nostalgic'
  }
];