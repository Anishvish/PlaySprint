"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { games, type GameId } from "@/data/games";
import { recordGameLaunch, updateHighScore } from "@/lib/storage";
import { useSound } from "@/hooks/useSound";
import { ShareActions } from "@/components/shared/ShareActions";

type GameShellProps = {
  gameId: GameId;
  scoreLabel: string;
  score: number | string;
  best?: number;
  shareText: string;
  onRestart: () => void;
  children: React.ReactNode;
};

export function GameShell({
  gameId,
  scoreLabel,
  score,
  best,
  shareText,
  onRestart,
  children
}: GameShellProps) {
  const game = useMemo(
    () => games.find((entry) => entry.id === gameId) ?? games[0],
    [gameId]
  );
  const { play } = useSound();
  const [suggestion, setSuggestion] = useState(games[1]);

  useEffect(() => {
    recordGameLaunch(gameId);
    const alternatives = games.filter((entry) => entry.id !== gameId);
    setSuggestion(alternatives[Math.floor(Math.random() * alternatives.length)]);
  }, [gameId]);

  useEffect(() => {
    if (typeof score === "number") {
      updateHighScore(gameId, score);
    }
  }, [gameId, score]);

  return (
    <div className="space-y-5">
      <section className="panel overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${game.accent}`} aria-hidden />
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_290px]">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-4xl">{game.emoji}</p>
                <h1 className="mt-3 font-display text-4xl font-bold">
                  {game.name}
                </h1>
                <p className="mt-2 max-w-xl text-white/65">{game.challenge}</p>
              </div>
              <button
                onClick={() => {
                  play("click");
                  onRestart();
                }}
                className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-mist"
              >
                Restart
              </button>
            </div>

            <div className="panel-muted p-3 sm:p-4">{children}</div>
          </div>

          <aside className="space-y-4">
            <div className="panel-muted p-4">
              <p className="text-sm text-white/55">{scoreLabel}</p>
              <p className="mt-2 font-display text-5xl font-bold">{score}</p>
              <p className="mt-3 text-sm text-white/60">
                Best score: <span className="font-bold text-white">{best ?? 0}</span>
              </p>
            </div>

            <div className="panel-muted p-4">
              <p className="text-sm text-white/55">Share this run</p>
              <ShareActions text={shareText} className="mt-4" />
            </div>

            <div className="panel-muted p-4">
              <p className="text-sm text-white/55">Random next game</p>
              <Link
                href={suggestion.href}
                className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 p-4 transition hover:bg-white/12"
              >
                <div>
                  <p className="text-xl">{suggestion.emoji}</p>
                  <p className="mt-1 font-bold">{suggestion.name}</p>
                </div>
                <span className="text-white/50">{">"}</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
