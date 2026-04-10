export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  year: number;
  color: string;
  albumArt: string;
}

export function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function makeArt(color: string, letter: string): string {
  const c2 = lighten(color);
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg width="80" height="80" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${color}"/>
      </linearGradient></defs>
      <rect width="80" height="80" fill="url(#g)"/>
      <circle cx="52" cy="28" r="18" fill="rgba(255,255,255,0.12)"/>
      <text x="40" y="51" text-anchor="middle" font-size="30" font-weight="bold" fill="rgba(255,255,255,0.9)" font-family="sans-serif">${letter}</text>
    </svg>`
  )}`;
}

function lighten(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.min(255, r + 80)},${Math.min(255, g + 80)},${Math.min(255, b + 80)})`;
}

const rawTracks = [
  { id: 't1',  title: 'Midnight Dreams',   artist: 'The Neon Wolves',  album: 'Electric Horizons',  genre: 'Synthwave',         duration: 223, year: 2021, color: '#1a237e' },
  { id: 't2',  title: 'Electric Feel',     artist: 'Chromatic Sky',    album: 'Voltage',            genre: 'Electropop',        duration: 198, year: 2020, color: '#4a148c' },
  { id: 't3',  title: 'Neon Lights',       artist: 'Prism Wave',       album: 'Light Spectrum',     genre: 'Indie Electronic',  duration: 245, year: 2022, color: '#006064' },
  { id: 't4',  title: 'Cosmic Journey',    artist: 'Starfall',         album: 'Nebula',             genre: 'Ambient',           duration: 312, year: 2019, color: '#1b5e20' },
  { id: 't5',  title: 'Synthwave Sunset',  artist: 'Retrograde',       album: 'Golden Hour',        genre: 'Synthwave',         duration: 267, year: 2021, color: '#bf360c' },
  { id: 't6',  title: 'Digital Rain',      artist: 'ByteCode',         album: 'Overflow',           genre: 'Techno',            duration: 189, year: 2023, color: '#01579b' },
  { id: 't7',  title: 'Hollow Moon',       artist: 'Luna Echo',        album: 'Phases',             genre: 'Dream Pop',         duration: 234, year: 2020, color: '#4a148c' },
  { id: 't8',  title: 'Glass Cities',      artist: 'Prism Wave',       album: 'Reflections',        genre: 'Indie',             duration: 201, year: 2022, color: '#880e4f' },
  { id: 't9',  title: 'Static Heart',      artist: 'The Neon Wolves',  album: 'Frequencies',        genre: 'Alt Rock',          duration: 178, year: 2021, color: '#e65100' },
  { id: 't10', title: 'Aurora Drive',      artist: 'Chromatic Sky',    album: 'Northern Lights',    genre: 'Electronic',        duration: 290, year: 2023, color: '#004d40' },
  { id: 't11', title: 'Phantom Signal',    artist: 'ByteCode',         album: 'Ghost Protocol',     genre: 'Techno',            duration: 215, year: 2022, color: '#263238' },
  { id: 't12', title: 'Velvet Storm',      artist: 'Luna Echo',        album: 'Thunder Kiss',       genre: 'Dream Pop',         duration: 253, year: 2020, color: '#4e342e' },
  { id: 't13', title: 'Pulse City',        artist: 'Retrograde',       album: 'Urban Drift',        genre: 'Synthwave',         duration: 199, year: 2019, color: '#37474f' },
  { id: 't14', title: 'Cascade',           artist: 'Starfall',         album: 'Waterfall',          genre: 'Ambient',           duration: 341, year: 2023, color: '#006064' },
  { id: 't15', title: 'Frequency 44',      artist: 'Chromatic Sky',    album: 'Tuned',              genre: 'Electronic',        duration: 176, year: 2021, color: '#1a237e' },
  { id: 't16', title: 'Crystal Method',    artist: 'Prism Wave',       album: 'Clarity',            genre: 'Indie Electronic',  duration: 228, year: 2022, color: '#4a148c' },
  { id: 't17', title: 'Night Drive',       artist: 'The Neon Wolves',  album: 'City After Dark',    genre: 'Synthwave',         duration: 261, year: 2020, color: '#1b5e20' },
  { id: 't18', title: 'Echoes in Code',    artist: 'ByteCode',         album: 'Recursion',          genre: 'Techno',            duration: 193, year: 2023, color: '#bf360c' },
  { id: 't19', title: 'Starborn',          artist: 'Starfall',         album: 'Origins',            genre: 'Ambient',           duration: 305, year: 2019, color: '#01579b' },
  { id: 't20', title: 'Retrowave',         artist: 'Retrograde',       album: 'Cassette Dreams',    genre: 'Synthwave',         duration: 241, year: 2021, color: '#006064' },
  { id: 't21', title: 'Lunar Static',      artist: 'Luna Echo',        album: 'Night Tides',        genre: 'Dream Pop',         duration: 217, year: 2022, color: '#880e4f' },
  { id: 't22', title: 'Binary Sunset',     artist: 'ByteCode',         album: 'Compile',            genre: 'Electronic',        duration: 185, year: 2023, color: '#e65100' },
  { id: 't23', title: 'Soft Particles',    artist: 'Chromatic Sky',    album: 'Quantum',            genre: 'Electropop',        duration: 232, year: 2020, color: '#004d40' },
  { id: 't24', title: 'Neon Requiem',      artist: 'The Neon Wolves',  album: 'Elegies',            genre: 'Alt Rock',          duration: 278, year: 2021, color: '#263238' },
  { id: 't25', title: 'Infinite Loop',     artist: 'Prism Wave',       album: 'Repeat',             genre: 'Indie Electronic',  duration: 255, year: 2022, color: '#4e342e' },
];

export const mockTracks: Track[] = rawTracks.map(t => ({
  ...t,
  albumArt: makeArt(t.color, t.title.charAt(0)),
}));