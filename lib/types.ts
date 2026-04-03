import type { GameId } from "@/data/games";

export type AppStorage = {
  high_scores: Partial<Record<GameId, number>>;
  daily_streak: number;
  last_played_date: string;
  total_games_played: number;
  last_played_game: GameId | "";
  sound_enabled: boolean;
};

export type DailyStatus = {
  today: string;
  todayGame: GameId;
  streak: number;
  alreadyPlayedToday: boolean;
};
