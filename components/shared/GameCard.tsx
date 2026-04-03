import Link from "next/link";
import type { GameMeta } from "@/data/games";

export function GameCard({ game, badge }: { game: GameMeta; badge?: string }) {
  return (
    <Link
      href={game.href}
      className="group panel relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/10"
    >
      <div
        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${game.accent}`}
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl">{game.emoji}</p>
          <h3 className="mt-4 font-display text-2xl font-bold">{game.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/70">{game.tagline}</p>
        </div>
        {badge ? (
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-sun">
            {badge}
          </span>
        ) : null}
      </div>
      <p className="mt-5 text-sm text-white/55">{game.challenge}</p>
      <div className="mt-6 flex items-center gap-2 text-sm font-bold text-white">
        Play now
        <span className="transition group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}
