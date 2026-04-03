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

  return (
    <section className="grid gap-3 sm:grid-cols-3">
      <div className="panel-muted p-4">
        <p className="text-sm text-white/60">Daily streak</p>
        <p className="mt-2 font-display text-3xl font-bold">{`${stats.streak} \u{1F525}`}</p>
      </div>
      <div className="panel-muted p-4">
        <p className="text-sm text-white/60">Total games played</p>
        <p className="mt-2 font-display text-3xl font-bold">{stats.total}</p>
      </div>
      <div className="panel-muted p-4">
        <p className="text-sm text-white/60">Last played</p>
        <p className="mt-2 font-display text-2xl font-bold">{stats.lastPlayed}</p>
      </div>
    </section>
  );
}
