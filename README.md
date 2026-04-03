# PlaySprint

PlaySprint is a fast, mobile-first mini-games platform built with Next.js App Router, React, Tailwind CSS, Framer Motion, and localStorage. It focuses on instant play, daily streaks, shareable scores, and short sessions that feel polished on both phone and desktop.

## What Changed Recently

- Redesigned the homepage with a fuller, more premium visual style
- Improved motion, depth, and card presentation across the UI
- Expanded the game shell so game pages feel much closer to full-screen
- Reduced empty space and made layouts denser on mobile
- Added two more recognizable games:
  - `Street Cricket`
  - `Tic Tac Toe`
- Kept all routes frontend-only and localStorage-backed

## Highlights

- Instant play with no login
- Daily challenge rotation with streak tracking
- Copy/share result flows for repeat engagement
- Larger gameplay areas for phone and desktop
- Mobile-friendly controls where needed
- Lightweight sound with a global toggle
- Dynamic game route loading for fast first paint
- Arcade games, office-mode games, and classic games in one app

## Product Flow

```mermaid
flowchart TD
    A[User lands on PlaySprint] --> B[Homepage loads daily challenge, stats, and game sections]
    B --> C[User picks a game]
    C --> D[Game route lazy-loads the client component]
    D --> E[Game opens in the larger full-screen shell]
    E --> F[Gameplay updates score, streak-related activity, and high scores]
    F --> G[localStorage saves state]
    G --> H[User shares result or copies score]
    H --> I[User restarts or jumps to another game]
    I --> B
```

## Current Games

### Arcade

- `Snake Rush` at `/games/snake`
- `Word Guess` at `/games/word-guess`
- `Reaction Drop` at `/games/reaction`
- `Sky Runner` at `/games/runner`
- `Aim Trainer` at `/games/aim-trainer`
- `Memory Flip` at `/games/memory`
- `Block Puzzle` at `/games/block-puzzle`
- `Idle Clicker` at `/games/idle-clicker`

### Office Mode

- `Bug Smash` at `/games/bug-smash`
- `Ticket Triage` at `/games/ticket-triage`
- `Deploy Dash` at `/games/deploy-dash`

### Classics

- `Street Cricket` at `/games/cricket`
- `Tic Tac Toe` at `/games/tic-tac-toe`

## UI and Experience

- Full-bleed layered backgrounds and stronger visual hierarchy
- Bigger game layout using a wider, taller game shell
- Better mobile spacing and reduced dead space
- Richer cards, spotlight sections, and clearer homepage grouping
- Fast restart and quick-next-game flow on each game page

## Branding

- Website name: `PlaySprint`
- Primary logo asset: `public/logo-playsprint.svg`
- Shared logo component: `components/shared/BrandLogo.tsx`

The PlaySprint logo is a custom SVG, so it stays crisp and lightweight.

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS
- Framer Motion
- HTML5 Canvas
- localStorage

## Project Structure

- `app/`: App Router routes and entrypoints
- `components/games/`: game implementations
- `components/shared/`: homepage sections, cards, shell, sharing, branding
- `components/layout/`: app shell and top navigation
- `data/`: game catalog and word data
- `hooks/`: reusable hooks for loops, keyboard, timer, storage, and sound
- `lib/`: storage helpers and shared types
- `public/`: logo and static assets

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

Main logic lives in `lib/storage.ts`.

## Performance Notes

- Each game route uses dynamic imports
- Game loops use `requestAnimationFrame`
- The homepage remains mostly static and lightweight
- The app avoids backend calls entirely
- SVG branding keeps asset overhead low

## Engagement Features

- Daily challenge card
- Streak tracking
- High-score persistence
- Copy Score button
- Native share support where available
- Random next-game suggestion
- Confetti bursts on wins
- Quick-replay flow with visible restart actions

## Running Locally

### Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

### Run the Production Build Locally

After building:

```bash
npm run start
```

Then open [http://localhost:3000](http://localhost:3000).

## Verified Commands

The project has been verified with:

```bash
npm install
node_modules\.bin\tsc.cmd --noEmit
npm run build
```

## Important Files

- Homepage: `app/page.tsx`
- Global styles: `app/globals.css`
- App shell: `components/layout/AppShell.tsx`
- Daily challenge section: `components/shared/DailyChallenge.tsx`
- Full-screen game layout: `components/shared/GameShell.tsx`
- Game catalog: `data/games.ts`

## Future Ideas

- More classic games and local multiplayer options
- Screenshot-style share cards
- Achievements and streak milestones
- Mock leaderboard UI ready for future backend integration
- More visual themes per game
