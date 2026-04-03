# PlaySprint

PlaySprint is a mobile-first mini-games platform built with Next.js App Router, React, Tailwind CSS, Framer Motion, and localStorage. It is designed for instant play, fast repeat sessions, daily streaks, and shareable score moments.

## Highlights

- Instant play with no login or backend
- Daily challenge rotation with streak tracking
- Shareable results with copy and `navigator.share` support
- Mobile-first game layouts with visible restart actions
- Lightweight sound effects with a global toggle
- Lazy-loaded game routes for fast first paint
- Canvas-based arcade games plus quick interaction games
- New IT-themed office-break games for extra personality

## Current Games

### Core arcade games

- `Snake Rush` at `/games/snake`
- `Word Guess` at `/games/word-guess`
- `Reaction Drop` at `/games/reaction`
- `Sky Runner` at `/games/runner`
- `Aim Trainer` at `/games/aim-trainer`
- `Memory Flip` at `/games/memory`
- `Block Puzzle` at `/games/block-puzzle`
- `Idle Clicker` at `/games/idle-clicker`

### Office mode games

- `Bug Smash` at `/games/bug-smash`
- `Ticket Triage` at `/games/ticket-triage`
- `Deploy Dash` at `/games/deploy-dash`

## Branding

- Website name: `PlaySprint`
- Primary logo asset: [public/logo-playsprint.svg](C:\Users\KK COMPUTERS\Documents\PlaySprint\public\logo-playsprint.svg)
- Shared logo component: [components/shared/BrandLogo.tsx](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\shared\BrandLogo.tsx)

The logo is a custom, code-native SVG mark built for speed and crisp rendering. It is wired into the top navigation and app metadata.

## Tech Stack

- Next.js 16 App Router
- React 19 functional components
- Tailwind CSS
- Framer Motion for lightweight UI interactions
- HTML5 Canvas for animation-heavy games
- localStorage for persistence

## Project Structure

- [app](C:\Users\KK COMPUTERS\Documents\PlaySprint\app): routes and App Router entrypoints
- [components/games](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\games): all game implementations
- [components/shared](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\shared): cards, shell, brand, share controls, homepage modules
- [data](C:\Users\KK COMPUTERS\Documents\PlaySprint\data): game metadata and daily word source
- [hooks](C:\Users\KK COMPUTERS\Documents\PlaySprint\hooks): reusable hooks for loops, keyboard, local storage, sound, and timers
- [lib](C:\Users\KK COMPUTERS\Documents\PlaySprint\lib): storage logic and shared types
- [public](C:\Users\KK COMPUTERS\Documents\PlaySprint\public): brand assets

## Local Storage Model

PlaySprint stores lightweight user state in the browser:

```json
{
  "high_scores": {},
  "daily_streak": 0,
  "last_played_date": "",
  "total_games_played": 0,
  "last_played_game": "",
  "sound_enabled": true
}
```

Main storage logic lives in [lib/storage.ts](C:\Users\KK COMPUTERS\Documents\PlaySprint\lib\storage.ts).

## Performance Notes

- Each game route uses dynamic imports so game code is only loaded when needed.
- Arcade loops rely on `requestAnimationFrame` through [hooks/useGameLoop.ts](C:\Users\KK COMPUTERS\Documents\PlaySprint\hooks\useGameLoop.ts).
- The homepage stays lightweight and mostly static.
- The logo is SVG-based and local, so no extra branding fetch is needed.
- External state is avoided in favor of compact local component state and refs.

## Viral and Engagement Features

- Daily challenge card on the homepage
- Daily streak tracking
- High-score persistence
- “Copy Score” and native share support
- Random next-game suggestion on every game page
- Fast restart from a persistent action
- Light confetti bursts on wins
- Office-mode cards that make the platform feel more memorable and social

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Check

Verified in this workspace with:

```bash
npm install
npm run build
```

## Notable Files

- Homepage: [app/page.tsx](C:\Users\KK COMPUTERS\Documents\PlaySprint\app\page.tsx)
- App shell: [components/layout/AppShell.tsx](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\layout\AppShell.tsx)
- Daily challenge: [components/shared/DailyChallenge.tsx](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\shared\DailyChallenge.tsx)
- Shared game shell: [components/shared/GameShell.tsx](C:\Users\KK COMPUTERS\Documents\PlaySprint\components\shared\GameShell.tsx)
- Game catalog: [data/games.ts](C:\Users\KK COMPUTERS\Documents\PlaySprint\data\games.ts)

## Future Ideas

- Weekly challenge mode
- Screenshot-style share cards
- Fake leaderboard UI backed by a future API
- More work-themed games like “Standup Sprint” or “Merge Conflict Panic”
- Achievement badges and streak milestones
