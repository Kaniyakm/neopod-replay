🎧 NeoPod — A Modern Reimagining of the iPod Experience
NeoPod is a nostalgia‑powered digital iPod replica built with modern web technologies, streaming APIs, and intelligent audio systems. It blends retro hardware‑inspired interaction with contemporary capabilities like Apple Music integration, MP3 uploads, AI‑generated playlists, and immersive visualizers.

NeoPod evolves from a playful UI replica into a full personal listening platform with memory, identity, and intelligent recommendations.

🚀 Features
🎛 iPod‑Inspired Interface
Fully functional scroll wheel with mathematically accurate rotation detection

Retro LCD‑style UI with skeuomorphic touches

Animated menu transitions and classic navigation flow

Click‑wheel haptic sound simulation

🔐 Authentication
OAuth login with Apple Music (Phase 2)

Secure token handling and refresh flow

User identity + subscription validation

Provider‑agnostic auth layer for future integrations

🎵 Music Playback
Stream playlists from Apple Music

Local MP3 upload mode with ID3 tag parsing

Unified playback engine for streaming + local files

Album artwork, metadata, and progress tracking

Web Audio API integration for real‑time analysis

🧠 Modern Enhancements
AI‑generated nostalgic playlists (Phase 3)

Mood‑reactive UI lighting

Smart Nostalgia Engine powered by listening history

Time Capsule Mode with “On This Day” playback

Memory‑based recommendations and emotional clustering

🎥 Visualizer Mode
Web Audio API frequency analysis

Canvas and Three.js visualizers

Waveform, spectrum, pulse ring, and retro pixel glow modes

Beat‑reactive animations and album‑art‑driven color palettes

🏗 Tech Stack
Frontend
React 18

TypeScript

Tailwind CSS

Zustand (state management)

Framer Motion (animations)

Web Audio API

Three.js (advanced visualizers)

Optional Backend
Node.js + Express

OAuth token exchange for Apple Music

OpenAI API for playlist title generation + nostalgia clustering

Secure proxy for streaming API calls

📐 Architecture Overview
NeoPod is built around a provider abstraction layer that decouples the UI from the music source.

Code
UI Layer (React)
     ↓
State Manager (Zustand)
     ↓
Music Provider Interface
     ↓
┌───────────────────────────────┐
│ AppleMusicProvider (Phase 2)  │
│ LocalFileProvider (Phase 2)   │
│ MockProvider (Dev)            │
└───────────────────────────────┘
Provider Interface
ts
interface MusicProvider {
  login(): Promise<void>;
  getPlaylists(): Promise<Playlist[]>;
  playTrack(trackId: string): void;
  getTrackMetadata(trackId: string): Promise<TrackMetadata>;
}
This architecture ensures seamless switching between Apple Music, MP3 uploads, and mock data without UI changes.

🧮 Scroll Wheel Implementation
The scroll wheel simulates the classic iPod click‑wheel using angular displacement:

Track pointer position relative to wheel center

Compute angle using atan2(y, x)

Compare angle delta between frames

Accumulate rotation

Trigger menu navigation when thresholds are crossed

This produces smooth, natural, hardware‑accurate scrolling.

🧪 Local Development
bash
npm install
npm run dev
Build for production:

bash
npm run build
📦 Roadmap
Phase 1 — Core Experience
Scroll wheel engine

Menu system

Playback engine

Basic visualizer

Phase 2 — Platform Expansion (Single Unified Release)
Apple Music Integration (MusicKit + OAuth)

MP3 Upload Mode

Time Capsule Storage (IndexedDB)

Unified provider architecture

Phase 3 — Intelligence + Social
AI Nostalgia Engine

Advanced Visualizer Suite

Social Sharing (capsule cards, playlist exports)

Memory‑based recommendations

🌐 Deployment
NeoPod is optimized for static hosting platforms like Netlify or Vercel.
The production build lives in dist/ and requires no backend unless using OAuth or AI features.

📄 License
MIT License — free to use, modify, and build upon.
