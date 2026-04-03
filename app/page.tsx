import { DailyChallenge } from "@/components/shared/DailyChallenge";
import { GameCard } from "@/components/shared/GameCard";
import { StatsStrip } from "@/components/shared/StatsStrip";
import { games } from "@/data/games";
import { getTodayGame } from "@/lib/storage";

const officeMode = ["bug-smash", "ticket-triage", "deploy-dash"];

export default function HomePage() {
  const todayGame = getTodayGame();
  const officeGames = games.filter((game) => officeMode.includes(game.id));
  const coreGames = games.filter((game) => !officeMode.includes(game.id));

  return (
    <div className="space-y-8">
      <DailyChallenge />
      <StatsStrip />

      <section id="office-games" className="panel-muted p-5 sm:p-6">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-spark">
          New Office Mode
        </p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              IT-break games for bug hunters, ticket tamers, and deploy heroes.
            </h2>
            <p className="mt-2 max-w-2xl text-white/65">
              Fast, funny rounds built around everyday team chaos so PlaySprint feels
              more original than a generic arcade bundle.
            </p>
          </div>
          <p className="text-sm text-white/50">Short loops. Big office energy.</p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {officeGames.map((game) => (
            <GameCard key={game.id} game={game} badge="New" />
          ))}
        </div>
      </section>

      <section id="all-games" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/50">
              Core Games
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Pick a minute. Chase a better score.
            </h2>
          </div>
          <p className="hidden text-sm text-white/50 sm:block">
            Instant load. Instant restart. No login.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {coreGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              badge={game.id === todayGame ? "Daily pick" : undefined}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
