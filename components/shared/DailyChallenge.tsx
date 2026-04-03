"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { games } from "@/data/games";
import { getDailyStatus } from "@/lib/storage";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function DailyChallenge() {
  const [today, setToday] = useState(() => getDailyStatus());

  useEffect(() => {
    setToday(getDailyStatus());
  }, []);

  const game = games.find((entry) => entry.id === today.todayGame) ?? games[0];

  return (
    <section className="panel relative overflow-hidden p-6 sm:p-8">
      <div
        className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${game.accent}`}
      />
      <div className="grid gap-6 md:grid-cols-[1.35fr_0.65fr] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-sun">
            Today&apos;s Game
          </p>
          <div className="mt-4">
            <BrandLogo size={60} />
          </div>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Fast rounds. Daily streaks. New office-chaos mini-games built for sharing.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Jump into {game.name} for today&apos;s challenge, keep your streak alive,
            then bounce into Bug Smash, Ticket Triage, or Deploy Dash when the team
            chat needs a quick brag-worthy break.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={game.href}
              className="rounded-full bg-white px-5 py-3 font-bold text-ink transition hover:bg-mist"
            >
              Play {game.name}
            </Link>
            <Link
              href="#office-games"
              className="rounded-full border border-white/12 bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/12"
            >
              Try office mode
            </Link>
          </div>
        </div>

        <div className="panel-muted animate-float p-5">
          <div className="text-6xl">{game.emoji}</div>
          <h2 className="mt-4 font-display text-2xl font-bold">{game.name}</h2>
          <p className="mt-2 text-sm leading-6 text-white/65">{game.challenge}</p>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/10 p-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                Streak
              </p>
              <p className="mt-1 font-display text-3xl font-bold">
                {statsWithFire(today.streak)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                Status
              </p>
              <p className="mt-1 text-sm font-bold text-spark">
                {today.alreadyPlayedToday ? "Protected today" : "Ready to claim"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function statsWithFire(value: number) {
  return `${value} \u{1F525}`;
}
