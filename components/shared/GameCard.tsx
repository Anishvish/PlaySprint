import Link from "next/link";
import type { GameMeta } from "@/data/games";

export function GameCard({ game, badge }: { game: GameMeta; badge?: string }) {
  return (
    <Link
      href={game.href}
      className="group panel surface-glow relative flex min-h-[260px] flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1.5 hover:bg-white/[0.12] sm:min-h-[300px] sm:p-6"
    >
      <div
        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${game.accent}`}
      />
      <div
        className={`absolute -right-12 top-10 h-28 w-28 rounded-full bg-gradient-to-br ${game.accent} opacity-25 blur-2xl transition duration-300 group-hover:scale-125`}
      />
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.09] text-3xl shadow-lg shadow-black/20">
            {game.emoji}
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-[1.9rem]">
              {game.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/72">{game.tagline}</p>
          </div>
        </div>
        {badge ? (
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-sun">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="mt-auto space-y-5 pt-8">
        <p className="text-sm leading-6 text-white/60">{game.challenge}</p>
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
          <span className="text-sm font-semibold text-white/92">Play now</span>
          <span className="text-lg text-white/60 transition group-hover:translate-x-1">
            {">"}
          </span>
        </div>
      </div>
    </Link>
  );
}
