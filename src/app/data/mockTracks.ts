export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  albumArt: string;
  audioUrl: string; // Mock URL for now
  year: number;
  genre: string;
  mood: 'energetic' | 'chill' | 'nostalgic';
}

export const mockTracks: Track[] = [
  // R&B
  {
    id: "1",
    title: "Midnight Thoughts",
    artist: "Jasmine Cole",
    album: "Velvet Dreams",
    duration: 245,
    albumArt: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track1.mp3",
    year: 2022,
    genre: "R&B",
    mood: 'chill'
  },
  {
    id: "2",
    title: "Feel the Vibe",
    artist: "Marcus Rivers",
    album: "Soul Sessions",
    duration: 198,
    albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track2.mp3",
    year: 2021,
    genre: "R&B",
    mood: 'energetic'
  },
  {
    id: "3",
    title: "Forever Yours",
    artist: "Alicia Monroe",
    album: "Heartstrings",
    duration: 212,
    albumArt: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track3.mp3",
    year: 2023,
    genre: "R&B",
    mood: 'nostalgic'
  },
  
  // Pop
  {
    id: "4",
    title: "Electric Love",
    artist: "Luna Park",
    album: "Neon Nights",
    duration: 221,
    albumArt: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track4.mp3",
    year: 2023,
    genre: "Pop",
    mood: 'energetic'
  },
  {
    id: "5",
    title: "Dancing in the Rain",
    artist: "The Skyline",
    album: "Summer Anthems",
    duration: 195,
    albumArt: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track5.mp3",
    year: 2022,
    genre: "Pop",
    mood: 'energetic'
  },
  {
    id: "6",
    title: "Memories Fade",
    artist: "Echo Heart",
    album: "Reflections",
    duration: 234,
    albumArt: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track6.mp3",
    year: 2020,
    genre: "Pop",
    mood: 'nostalgic'
  },

  // Contemporary Country
  {
    id: "7",
    title: "Back Roads",
    artist: "Tyler Hayes",
    album: "Small Town Stories",
    duration: 256,
    albumArt: "https://images.unsplash.com/photo-1446511437394-36cdff3ae1b3?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track7.mp3",
    year: 2023,
    genre: "Country",
    mood: 'nostalgic'
  },
  {
    id: "8",
    title: "Sunrise on the Farm",
    artist: "Carrie Blake",
    album: "Golden Fields",
    duration: 243,
    albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track8.mp3",
    year: 2022,
    genre: "Country",
    mood: 'chill'
  },
  {
    id: "9",
    title: "Wild & Free",
    artist: "The Dusty Boots",
    album: "Rodeo Dreams",
    duration: 228,
    albumArt: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track9.mp3",
    year: 2021,
    genre: "Country",
    mood: 'energetic'
  },

  // Jazz
  {
    id: "10",
    title: "Blue Monday",
    artist: "The Miles Quartet",
    album: "Midnight Jazz",
    duration: 312,
    albumArt: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track10.mp3",
    year: 2020,
    genre: "Jazz",
    mood: 'chill'
  },
  {
    id: "11",
    title: "Smooth Serenade",
    artist: "Ella Grace",
    album: "Jazz Lounge",
    duration: 289,
    albumArt: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track11.mp3",
    year: 2019,
    genre: "Jazz",
    mood: 'chill'
  },
  {
    id: "12",
    title: "Take Five Again",
    artist: "The Dave Brubeck Experience",
    album: "Time Signatures",
    duration: 267,
    albumArt: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track12.mp3",
    year: 2021,
    genre: "Jazz",
    mood: 'nostalgic'
  },

  // Hip Hop
  {
    id: "13",
    title: "City Lights",
    artist: "J. Supreme",
    album: "Urban Chronicles",
    duration: 198,
    albumArt: "https://images.unsplash.com/photo-1496293455970-f8581aae0e3b?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track13.mp3",
    year: 2023,
    genre: "Hip Hop",
    mood: 'energetic'
  },
  {
    id: "14",
    title: "Dreams & Hustle",
    artist: "K-Flow",
    album: "The Come Up",
    duration: 234,
    albumArt: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track14.mp3",
    year: 2022,
    genre: "Hip Hop",
    mood: 'energetic'
  },
  {
    id: "15",
    title: "Old School Flow",
    artist: "The Boom Bap Collective",
    album: "Back to the Essence",
    duration: 212,
    albumArt: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track15.mp3",
    year: 2020,
    genre: "Hip Hop",
    mood: 'nostalgic'
  },

  // Caribbean/Reggae
  {
    id: "16",
    title: "Island Breeze",
    artist: "Marley Jr.",
    album: "Caribbean Nights",
    duration: 245,
    albumArt: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track16.mp3",
    year: 2021,
    genre: "Reggae",
    mood: 'chill'
  },
  {
    id: "17",
    title: "One Love Rising",
    artist: "The Kingston Crew",
    album: "Positive Vibrations",
    duration: 256,
    albumArt: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track17.mp3",
    year: 2022,
    genre: "Reggae",
    mood: 'chill'
  },
  {
    id: "18",
    title: "Sunshine Rhythm",
    artist: "Tropical Dreams",
    album: "Beach Party",
    duration: 223,
    albumArt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track18.mp3",
    year: 2023,
    genre: "Reggae",
    mood: 'energetic'
  },

  // Gospel
  {
    id: "19",
    title: "Amazing Grace (Remix)",
    artist: "The Gospel Choir",
    album: "Modern Worship",
    duration: 267,
    albumArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track19.mp3",
    year: 2022,
    genre: "Gospel",
    mood: 'nostalgic'
  },
  {
    id: "20",
    title: "Joyful Noise",
    artist: "Praise & Worship",
    album: "Sunday Morning",
    duration: 243,
    albumArt: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track20.mp3",
    year: 2021,
    genre: "Gospel",
    mood: 'energetic'
  },
  {
    id: "21",
    title: "Higher Ground",
    artist: "Faith Walker",
    album: "Spiritual Journey",
    duration: 289,
    albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track21.mp3",
    year: 2023,
    genre: "Gospel",
    mood: 'energetic'
  },

  // Kids
  {
    id: "22",
    title: "Happy Little Dinosaur",
    artist: "The Fun Friends",
    album: "Playful Tunes",
    duration: 156,
    albumArt: "https://images.unsplash.com/photo-1483086431886-3590a88317fe?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track22.mp3",
    year: 2022,
    genre: "Kids",
    mood: 'energetic'
  },
  {
    id: "23",
    title: "ABC Adventure",
    artist: "Learning Lane",
    album: "Educational Beats",
    duration: 134,
    albumArt: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track23.mp3",
    year: 2021,
    genre: "Kids",
    mood: 'energetic'
  },
  {
    id: "24",
    title: "Sleepy Time Stars",
    artist: "Dreamland Orchestra",
    album: "Bedtime Stories",
    duration: 198,
    albumArt: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track24.mp3",
    year: 2023,
    genre: "Kids",
    mood: 'chill'
  },
  {
    id: "25",
    title: "Rainbow Dance Party",
    artist: "The Wiggly Bunch",
    album: "Party Time",
    duration: 145,
    albumArt: "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=400&h=400&fit=crop",
    audioUrl: "/mock-audio/track25.mp3",
    year: 2022,
    genre: "Kids",
    mood: 'energetic'
  }
];

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
