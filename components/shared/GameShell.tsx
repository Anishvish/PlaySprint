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
    <div className="space-y-4">
      <section className="panel surface-glow relative overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${game.accent}`} aria-hidden />
        <div
          className={`pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-br ${game.accent} opacity-20 blur-3xl`}
        />

        <div className="grid min-h-[calc(100vh-8rem)] gap-4 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-5 lg:p-5">
          <div className="panel-muted flex min-h-[70vh] flex-col overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-5">
              <div className="max-w-3xl">
                <p className="text-3xl sm:text-4xl">{game.emoji}</p>
                <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
                  {game.name}
                </h1>
                <p className="mt-2 text-sm leading-6 text-white/65 sm:text-base">
                  {game.challenge}
                </p>
              </div>
              <button
                onClick={() => {
                  play("click");
                  onRestart();
                }}
                className="rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-mist"
              >
                Restart
              </button>
            </div>

            <div className="flex-1 p-3 sm:p-5">{children}</div>
          </div>

          <aside className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="panel-muted p-4 sm:p-5">
              <p className="text-sm text-white/55">{scoreLabel}</p>
              <p className="mt-2 font-display text-4xl font-bold sm:text-5xl">{score}</p>
              <p className="mt-3 text-sm text-white/60">
                Best score: <span className="font-bold text-white">{best ?? 0}</span>
              </p>
            </div>

            <div className="panel-muted p-4 sm:p-5">
              <p className="text-sm text-white/55">Share this run</p>
              <ShareActions text={shareText} className="mt-4" />
            </div>

            <div className="panel-muted p-4 sm:p-5">
              <p className="text-sm text-white/55">Random next game</p>
              <Link
                href={suggestion.href}
                className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/12"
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
