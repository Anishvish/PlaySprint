"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
    <section className="panel surface-glow relative overflow-hidden px-5 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-10">
      <div
        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${game.accent}`}
      />
      <div
        className={`absolute -left-12 top-14 h-40 w-40 rounded-full bg-gradient-to-br ${game.accent} opacity-25 blur-3xl`}
      />
      <div className="absolute right-[-4rem] top-[-1rem] h-48 w-48 rounded-full bg-white/10 blur-3xl" />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="space-y-6">
          <BrandLogo size={68} />
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-sun">
              Today&apos;s Game
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[0.95] text-balance sm:text-6xl lg:text-7xl">
              Play faster, share louder, and fill every spare minute with a better-looking arcade.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
              Today&apos;s challenge is <span className="font-semibold text-white">{game.name}</span>.
              Jump in instantly, protect the streak, then keep the momentum rolling with classic
              games, office chaos, and phone-friendly rematches.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <InfoPill label="Daily pick" value={`${game.emoji} ${game.name}`} />
            <InfoPill label="Streak" value={`${today.streak} \u{1F525}`} />
            <InfoPill
              label="Status"
              value={today.alreadyPlayedToday ? "Protected today" : "Ready to claim"}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.div whileTap={{ scale: 0.97 }}>
              <Link
                href={game.href}
                className="inline-flex rounded-full bg-white px-6 py-3 font-bold text-ink transition hover:bg-mist"
              >
                Play {game.name}
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Link
                href="#game-library"
                className="inline-flex rounded-full border border-white/12 bg-white/10 px-6 py-3 font-bold text-white transition hover:bg-white/14"
              >
                Explore library
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="panel-muted surface-glow relative overflow-hidden p-5"
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${game.accent}`}
            />
            <div className="text-6xl">{game.emoji}</div>
            <h2 className="mt-4 font-display text-3xl font-bold">{game.name}</h2>
            <p className="mt-3 text-sm leading-6 text-white/65">{game.challenge}</p>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">
                Quick pitch
              </p>
              <p className="mt-3 text-sm leading-6 text-white/80">
                Built for one-minute loops, instant retries, and messages that make friends tap back in.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-4">
            <MetricCard
              title="Phone-first"
              value="Full-width game view"
              body="Bigger play areas, less dead space, better thumb reach."
            />
            <MetricCard
              title="Fresh mix"
              value="Arcade + office + classics"
              body="Snake, cricket, tic-tac-toe, and more in one scroll."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-black/20 px-4 py-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-white/92">{value}</p>
    </div>
  );
}

function MetricCard({
  title,
  value,
  body
}: {
  title: string;
  value: string;
  body: string;
}) {
  return (
    <div className="panel-muted surface-glow p-5">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
        {title}
      </p>
      <p className="mt-3 font-display text-2xl font-bold">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/62">{body}</p>
    </div>
  );
}
