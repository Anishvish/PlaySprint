import { buildShareText } from "@/lib/storage";

export function getScoreShareText(game: string, score: number | string, suffix?: string) {
  return buildShareText({
    game,
    score,
    suffix
  });
}
