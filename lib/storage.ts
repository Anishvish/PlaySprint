import { games, type GameId } from "@/data/games";
import type { AppStorage, DailyStatus } from "@/lib/types";

export const STORAGE_KEY = "playsprint_storage";

export const defaultStorage: AppStorage = {
  high_scores: {},
  daily_streak: 0,
  last_played_date: "",
  total_games_played: 0,
  last_played_game: "",
  sound_enabled: true
};

export function getTodayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function getTodayGame(date = new Date()): GameId {
  const base = new Date("2026-01-01T00:00:00.000Z").getTime();
  const diff = Math.floor((date.getTime() - base) / 86_400_000);
  return games[((diff % games.length) + games.length) % games.length].id;
}

export function readStorage(): AppStorage {
  if (typeof window === "undefined") {
    return defaultStorage;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? ({ ...defaultStorage, ...JSON.parse(raw) } as AppStorage) : defaultStorage;
  } catch {
    return defaultStorage;
  }
}

export function writeStorage(next: AppStorage) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function updateStorage(
  updater: (current: AppStorage) => AppStorage
): AppStorage {
  const current = readStorage();
  const next = updater(current);
  writeStorage(next);
  return next;
}

export function getDailyStatus(date = new Date()): DailyStatus {
  const today = getTodayKey(date);
  const storage = readStorage();
  return {
    today,
    todayGame: getTodayGame(date),
    streak: storage.daily_streak,
    alreadyPlayedToday: storage.last_played_date === today
  };
}

export function recordGameLaunch(gameId: GameId) {
  const today = getTodayKey();
  return updateStorage((current) => {
    const isNewDay = current.last_played_date !== today;
    const previousDate = current.last_played_date
      ? new Date(current.last_played_date)
      : null;
    const todayDate = new Date(today);
    let streak = current.daily_streak;

    if (isNewDay) {
      if (!previousDate) {
        streak = 1;
      } else {
        const diff = Math.round(
          (todayDate.getTime() - previousDate.getTime()) / 86_400_000
        );
        streak = diff === 1 ? streak + 1 : 1;
      }
    }

    return {
      ...current,
      daily_streak: streak,
      last_played_date: today,
      total_games_played: current.total_games_played + 1,
      last_played_game: gameId
    };
  });
}

export function updateHighScore(gameId: GameId, score: number) {
  return updateStorage((current) => ({
    ...current,
    high_scores: {
      ...current.high_scores,
      [gameId]: Math.max(score, current.high_scores[gameId] ?? 0)
    }
  }));
}

export function setSoundEnabled(enabled: boolean) {
  return updateStorage((current) => ({
    ...current,
    sound_enabled: enabled
  }));
}

export function buildShareText({
  game,
  score,
  suffix,
  detail
}: {
  game: string;
  score: string | number;
  suffix?: string;
  detail?: string;
}) {
  return `${game}: ${score} ${suffix ?? "\u{1F525}"}\n${detail ?? "Can you beat me? \u{1F3AE}"}\nPlay on PlaySprint`;
}

export function buildLeaderboardPayload(gameId: GameId, score: number) {
  return {
    gameId,
    score,
    createdAt: Date.now()
  };
}
