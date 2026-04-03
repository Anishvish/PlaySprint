"use client";

import { useEffect, useState } from "react";
import { games } from "@/data/games";
import { getDailyStatus, readStorage } from "@/lib/storage";

export function StatsStrip() {
  const [stats, setStats] = useState(() => ({
    streak: 0,
    total: 0,
    lastPlayed: ""
  }));

  useEffect(() => {
    const storage = readStorage();
    const daily = getDailyStatus();
    const lastPlayedName =
      games.find((game) => game.id === storage.last_played_game)?.name ?? "None yet";
    setStats({
      streak: daily.streak,
      total: storage.total_games_played,
      lastPlayed: lastPlayedName
    });
  }, []);

  const items = [
    { label: "Daily streak", value: `${stats.streak} \u{1F525}`, tone: "from-amber-300 to-rose-300" },
    { label: "Games played", value: `${stats.total}`, tone: "from-cyan-300 to-sky-300" },
    { label: "Last played", value: stats.lastPlayed, tone: "from-emerald-300 to-lime-200" }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="panel-muted surface-glow relative overflow-hidden p-5"
        >
          <div
            className={`absolute right-0 top-0 h-24 w-24 rounded-full bg-gradient-to-br ${item.tone} opacity-20 blur-2xl`}
          />
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
            {item.label}
          </p>
          <p className="mt-4 max-w-[14ch] font-display text-3xl font-bold sm:text-4xl">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}
