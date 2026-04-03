export type GameId =
  | "snake"
  | "word-guess"
  | "reaction"
  | "runner"
  | "aim-trainer"
  | "memory"
  | "block-puzzle"
  | "idle-clicker"
  | "bug-smash"
  | "ticket-triage"
  | "deploy-dash";

export type GameMeta = {
  id: GameId;
  name: string;
  emoji: string;
  href: string;
  tagline: string;
  challenge: string;
  accent: string;
};

export const games: GameMeta[] = [
  {
    id: "snake",
    name: "Snake Rush",
    emoji: "🐍",
    href: "/games/snake",
    tagline: "Swipe-fast snake with rising speed and clutch turns.",
    challenge: "Beat the longest trail before the arena closes in.",
    accent: "from-emerald-400 via-teal-300 to-cyan-300"
  },
  {
    id: "word-guess",
    name: "Word Guess",
    emoji: "🧠",
    href: "/games/word-guess",
    tagline: "Daily 5-letter puzzle with streak fuel baked in.",
    challenge: "Read the colors, solve the word, protect the streak.",
    accent: "from-fuchsia-400 via-rose-300 to-amber-200"
  },
  {
    id: "reaction",
    name: "Reaction Drop",
    emoji: "⚡",
    href: "/games/reaction",
    tagline: "Tap the moment the screen flashes into go mode.",
    challenge: "Pure reflex. Pure bragging rights.",
    accent: "from-yellow-300 via-orange-300 to-rose-400"
  },
  {
    id: "runner",
    name: "Sky Runner",
    emoji: "🏃",
    href: "/games/runner",
    tagline: "One-touch runner with escalating obstacle chaos.",
    challenge: "Jump late, land smooth, survive the speed ramp.",
    accent: "from-sky-300 via-indigo-300 to-violet-300"
  },
  {
    id: "aim-trainer",
    name: "Aim Trainer",
    emoji: "🎯",
    href: "/games/aim-trainer",
    tagline: "Tiny targets, rapid spawns, accuracy pressure.",
    challenge: "Find rhythm and keep your hit rate above the line.",
    accent: "from-red-400 via-pink-300 to-orange-200"
  },
  {
    id: "memory",
    name: "Memory Flip",
    emoji: "🃏",
    href: "/games/memory",
    tagline: "Classic flip game with quick rounds and clean pacing.",
    challenge: "Clear the board in fewer moves than yesterday.",
    accent: "from-lime-300 via-emerald-300 to-cyan-200"
  },
  {
    id: "block-puzzle",
    name: "Block Puzzle",
    emoji: "🧩",
    href: "/games/block-puzzle",
    tagline: "Place pieces, clear lines, keep the board alive.",
    challenge: "Drag smart and chain clears before the tray jams.",
    accent: "from-violet-300 via-fuchsia-300 to-pink-300"
  },
  {
    id: "idle-clicker",
    name: "Idle Clicker",
    emoji: "💸",
    href: "/games/idle-clicker",
    tagline: "Tap, upgrade, and let the machine print points.",
    challenge: "Build momentum fast enough to trigger compounding joy.",
    accent: "from-amber-300 via-yellow-200 to-lime-200"
  },
  {
    id: "bug-smash",
    name: "Bug Smash",
    emoji: "🐞",
    href: "/games/bug-smash",
    tagline: "Whack runaway bugs before they escape the code editor.",
    challenge: "Fast clicks, clean board, tiny QA victory lap.",
    accent: "from-rose-400 via-orange-300 to-amber-200"
  },
  {
    id: "ticket-triage",
    name: "Ticket Triage",
    emoji: "🗂️",
    href: "/games/ticket-triage",
    tagline: "Sort hot tickets before the queue starts melting down.",
    challenge: "Prioritize fast, protect uptime, avoid false alarms.",
    accent: "from-cyan-300 via-sky-300 to-indigo-300"
  },
  {
    id: "deploy-dash",
    name: "Deploy Dash",
    emoji: "🚀",
    href: "/games/deploy-dash",
    tagline: "Pick the right release action before the timer burns down.",
    challenge: "Ship clean. Roll back danger. Build that ops legend.",
    accent: "from-violet-300 via-fuchsia-300 to-rose-300"
  }
];
