🎧 REPLAY™ / NEOPOD
Digital iPod Nano (Color Era) Reimagined
🟣 1️⃣ FIGMA COVER PAGE COPY
Product Name

Replay™ (NeoPod)

Tagline

A nostalgia-powered digital iPod experience built with modern web technologies.

Product Summary

Replay™ reimagines the iPod Nano (Color Era) as a modern web application. It replicates authentic click-wheel navigation and retro UI aesthetics while integrating intelligent music features like AI-powered playlists, Time Capsule listening history, and immersive visualizers.

The product blends early 2000s nostalgia with modern engineering standards.

🟣 2️⃣ PRODUCT VISION
Mission

To recreate the emotional and tactile experience of using an iPod, enhanced by intelligent streaming technology and modern front-end architecture.

Core Principles

Nostalgia-first design

Hardware-inspired interaction

Intelligent music personalization

Modular streaming architecture

Front-end excellence

🟣 3️⃣ FEATURE SCOPE (MVP + PHASED ROADMAP)
🎛 1. iPod Replica Navigation (MVP)
Functional Scroll Wheel

Circular gesture detection

Angular rotation math using atan2

Menu threshold-based navigation

Center select button

Left/right track skip

Play/Pause toggle

Menu Structure
Music
Playlists
Artists
Albums
Now Playing
Settings
UI States

Boot Screen

Main Menu

Submenu View

Now Playing Screen

Settings Panel

🎵 2. Mock Music Engine (MVP)

Purpose: Fully playable demo without external API dependency.

Capabilities

25 preloaded demo tracks

Album art

Artist metadata

Duration tracking

Shuffle / repeat

Recently played logging

Mood tagging

Engine Responsibilities

Playback state management

Progress tracking

Queue system

Audio visualization input

Time Capsule logging

🍎 3. Apple Music Login (Phase 2)

Integration via:

MusicKit JS

OAuth authentication

Playlist fetching

Streaming playback (subscription required)

Provider Abstraction Layer
interface MusicProvider {
  login(): Promise<void>
  getPlaylists(): Promise<Playlist[]>
  playTrack(trackId: string): void
}

Implementations:

MockProvider (MVP)

AppleMusicProvider (Phase 2)

📀 4. Nostalgia Mode
Classic Mode

Soft iPod Nano pastel themes

Minimal UI

Pixel-inspired typography

Battery indicator

Simulated storage meter

Modern Mode

Glassmorphism UI

Dynamic lighting

Animated gradients

Enhanced transitions

🧠 5. Smart Nostalgia Engine (Phase 3)
AI-Generated Playlists

Examples:

“2009 School Bus Vibes”

“Summer 2012 Energy”

“After School Throwbacks”

Logic Includes

Mood clustering

Year filtering

Listening frequency weighting

Time-of-day grouping

📅 6. Time Capsule Mode

Displays:

“On This Day” listening history

Weekly playback summary

Emotional trends over time

Most played tracks by year

Requires:

Persistent listening log

Timestamp tracking

Playback session storage

🎥 7. Visualizer Mode

Built with:

Web Audio API

Canvas / Three.js

Modes:

Bar Spectrum

Circular Pulse

Retro Pixel Glow

Waveform Line

Reactive to:

Frequency bands

Volume intensity

Beat detection

🧠 USER FLOW DIAGRAM

You can convert this directly into a Figma flow chart.

[User Opens App]
        ↓
[Boot Screen]
        ↓
[Main Menu]
   ↓        ↓        ↓
Music   Playlists  Settings
   ↓
[Track List]
   ↓
[Now Playing]
   ↓
Visualizer Toggle ↔ Time Capsule View
   ↓
Return to Menu
Authentication Flow (Future)
[Login Screen]
        ↓
Choose Provider
   ↓            ↓
Mock        Apple Music
   ↓            ↓
Enter App with Session
🎨 VISUAL COMPONENT HIERARCHY MAP

This is your React architecture mapped visually.

App Root
<App>
 ├── <BootScreen />
 ├── <IPodShell>
 │     ├── <StatusBar />
 │     ├── <ScreenDisplay>
 │     │       ├── <MenuView />
 │     │       ├── <PlaylistView />
 │     │       ├── <NowPlayingView />
 │     │       ├── <SettingsView />
 │     │       └── <TimeCapsuleView />
 │     └── <ScrollWheel>
 │             ├── <MenuButton />
 │             ├── <CenterButton />
 │             ├── <ForwardButton />
 │             ├── <BackButton />
 │             └── <PlayPauseButton />
 └── <AudioEngine />
State Hierarchy
Global State (Zustand)
 ├── playbackState
 ├── currentTrack
 ├── queue
 ├── userSession
 ├── themeMode
 ├── visualizerMode
 └── listeningHistory
📊 DATABASE SCHEMA — TIME CAPSULE MODE

For local storage (IndexedDB) or future backend DB.

Table: users
Field	Type	Description
id	UUID	User ID
provider	string	Mock / Apple
created_at	timestamp	Account creation
Table: tracks
Field	Type	Description
id	string	Track ID
title	string	Song title
artist	string	Artist name
album	string	Album name
duration	integer	Duration (seconds)
mood	string	Mood tag
year	integer	Release year
Table: listening_sessions
Field	Type	Description
id	UUID	Session ID
user_id	UUID	User reference
track_id	string	Track reference
started_at	timestamp	When playback started
ended_at	timestamp	When playback ended
play_duration	integer	Seconds played
Table: daily_summary
Field	Type	Description
id	UUID	Record ID
user_id	UUID	User reference
date	date	Summary date
total_minutes	integer	Minutes listened
top_track	string	Most played track
dominant_mood	string	Most common mood
📈 Time Capsule Logic

On track end:

Log listening_session

Aggregate daily_summary

Update top tracks

Store mood distribution

Trigger “On This Day” lookup

🟣 NON-FUNCTIONAL REQUIREMENTS

60fps animation

Fully responsive

Touch + pointer support

Modular provider architecture

Audio playback under 100ms latency

Clean separation of concerns

🏁 Final Figma Page Structure

Cover Page (Brand + Vision)

Product Overview

Feature Scope

User Flow Diagram

Component Architecture

Database Schema

Roadmap

Technical Notes

If you'd like next, I can:

🔥 Create a full Product Requirements Document (PRD)

🧮 Build the actual ScrollWheel component logic file

🎛 Create Zustand state store implementation

🎨 Write a Figma design token system (colors, spacing, typography)

📦 Design the AI Nostalgia algorithm in detail

Tell me what level you want to take this to — portfolio project or startup-grade build.