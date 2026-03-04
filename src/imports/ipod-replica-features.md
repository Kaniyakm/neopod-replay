🟣 2️⃣ Product Goals
🎯 Primary Goal

Create a fully interactive digital iPod replica web app that:

Mimics authentic click-wheel navigation

Integrates modern streaming capabilities

Introduces AI-powered nostalgia features

Demonstrates senior-level front-end architecture

🎯 Secondary Goals

Showcase advanced UI animation

Demonstrate API integration

Implement audio visualization

Create modular provider architecture

🟣 3️⃣ Core Features (MVP Scope)
🎛 1. iPod Replica Navigation
Functional Scroll Wheel

Circular gesture detection

Angular math-based rotation tracking

Threshold-based menu navigation

Center button selection

Left/right track skip

Play/Pause toggle

Menu Structure
Music
Playlists
Artists
Albums
Now Playing
Settings
Navigation States

Boot screen

Main menu

Submenu view

Now Playing screen

Settings panel

📀 2. Nostalgia Mode
Classic Mode UI

Soft pastel iPod Nano color themes

Retro system font

Simple transitions

Battery indicator

Fake storage meter (ex: 6.4GB free)

Toggle Options

Classic Mode

Modern Mode

Sound Effects On/Off

Visualizer Mode On/Off

🎵 3. Mock Music Engine (MVP)

Instead of immediate streaming integration:

Phase 1:

Build internal music engine with demo data.

Demo Data Includes:

25 preloaded songs

Album art

Artist metadata

Duration

Genre

Mood tag

Engine Responsibilities:

Track playback state

Track progress time

Shuffle logic

Repeat logic

Playlist grouping

Recently played tracking

📂 Future Feature: Local MP3 Upload
Planned Capability

Allow users to:

Upload local MP3 files

Extract metadata

Store in IndexedDB

Visualize waveform

Add to custom playlists

Technologies

File API

Web Audio API decoding

IndexedDB for storage

Blob URL playback

🍎 Apple Music Login (Phase 2)

Integration using:

MusicKit JS

Apple OAuth

User playlist fetch

Stream playback (requires subscription)

Architecture:

Abstract provider layer:

interface MusicProvider {
  login(): Promise<void>
  getPlaylists(): Promise<Playlist[]>
  playTrack(trackId: string): void
}

Providers:

MockProvider

AppleMusicProvider

🟣 4️⃣ Advanced Feature Scope
🧠 Smart Nostalgia Engine

AI-generated playlist experiences:

Examples:

“2009 School Bus Vibes”

“Summer 2012 Energy”

“MySpace Era Anthems”

Logic Includes:

Mood tagging

Year filtering

Tempo grouping

Emotional clustering

Future:

AI-generated titles

Memory-based recommendations

📅 Time Capsule Mode

Feature:

Show listening history from previous days

“On This Day” playback

Historical stats

Requires:

Persistent local storage

Timestamp tracking

Listening session logging

🎥 Visualizer Mode

Built with:

Web Audio API

Canvas or Three.js

Frequency analysis

Visualizer Types:

Waveform

Bar spectrum

Circular pulse ring

Retro pixel glow mode

Visualizer reacts to:

Beat intensity

Volume levels

Frequency bands

🟣 5️⃣ UI System Structure (For Figma Frames)
Frame 1: Boot Screen

Apple-style fade in

Replay logo

Soft glow animation

Frame 2: Main Menu

Layout:

┌───────────────┐
│ Battery  Time │
├───────────────┤
│  > Music      │
│    Playlists  │
│    Artists    │
│    Albums     │
│    Settings   │
├───────────────┤
│   ScrollWheel │
└───────────────┘
Frame 3: Now Playing

Elements:

Album art

Song title

Artist

Progress bar

Time elapsed

Visualizer overlay option

Frame 4: Settings

Options:

Classic Mode

Modern Mode

Visualizer Toggle

Sound FX Toggle

Storage View

About Replay

🟣 6️⃣ Technical Architecture (Figma Technical Page)
Core Stack
Frontend

React

TypeScript

Tailwind

Framer Motion

Audio

Web Audio API

HTMLAudioElement fallback

Streaming

MusicKit JS (Apple)

Mock engine (MVP)

State Management

Zustand (recommended)
OR

Context API (simpler MVP)

State Includes:

Current track

Queue

Playback status

Scroll wheel position

Theme mode

User session

🟣 7️⃣ Non-Functional Requirements

Fully responsive

Mobile touch support

Desktop pointer support

Smooth 60fps animations

Accessible keyboard navigation

Clean modular architecture