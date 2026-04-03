import { DailyChallenge } from "@/components/shared/DailyChallenge";
import { GameCard } from "@/components/shared/GameCard";
import { StatsStrip } from "@/components/shared/StatsStrip";
import { games, type GameMeta } from "@/data/games";
import { getTodayGame } from "@/lib/storage";

export default function HomePage() {
  const todayGame = getTodayGame();
  const officeGames = games.filter((game) => game.category === "office");
  const classicGames = games.filter((game) => game.category === "classic");
  const arcadeGames = games.filter((game) => game.category === "arcade");

  return (
    <div className="space-y-6 sm:space-y-8">
      <DailyChallenge />
      <StatsStrip />

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel-muted surface-glow p-5 sm:p-6">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-spark">
            Why it feels better now
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Highlight title="Bigger sessions" body="Game pages stretch wider and taller so the play surface leads the page." />
            <Highlight title="Cleaner motion" body="Layered glows, stronger card depth, and more guided visual hierarchy." />
            <Highlight title="Less filler" body="Home sections now pack more content so the screen stays alive on phone and desktop." />
          </div>
        </div>

        <div className="panel-muted surface-glow p-5 sm:p-6">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-sun">
            Quick Picks
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {games.slice(0, 4).map((game) => (
              <div
                key={game.id}
                className="rounded-[24px] border border-white/10 bg-black/20 p-4"
              >
                <p className="text-2xl">{game.emoji}</p>
                <p className="mt-3 font-semibold">{game.name}</p>
                <p className="mt-1 text-sm text-white/60">{game.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GameSection
        id="office-mode"
        eyebrow="Office Mode"
        title="IT-break games built around tiny moments of workplace chaos."
        blurb="Bug hunts, ticket queues, and release-room nerves turned into quick loops that feel more original than another pile of generic clones."
        items={officeGames}
        badge="Work mode"
      />

      <GameSection
        id="classics"
        eyebrow="Classics"
        title="Familiar games that widen the lineup and boost repeat play."
        blurb="A few universal picks like cricket and tic-tac-toe make PlaySprint feel more complete and much easier to share with friends."
        items={classicGames}
        badge="Fresh"
      />

      <GameSection
        id="game-library"
        eyebrow="Arcade Library"
        title="Fast rounds, instant rematches, and no wasted screen space."
        blurb="The original quick-play stack is still here, now sitting in a fuller layout with stronger balance across desktop and phone."
        items={arcadeGames}
        todayGame={todayGame}
      />
    </div>
  );
}

function GameSection({
  id,
  eyebrow,
  title,
  blurb,
  items,
  badge,
  todayGame
}: {
  id: string;
  eyebrow: string;
  title: string;
  blurb: string;
  items: GameMeta[];
  badge?: string;
  todayGame?: string;
}) {
  return (
    <section id={id} className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/50">
            {eyebrow}
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-3xl font-bold text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-white/65">{blurb}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {items.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            badge={game.id === todayGame ? "Daily pick" : badge}
          />
        ))}
      </div>
    </section>
  );
}

function Highlight({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
      <p className="font-display text-xl font-bold">{title}</p>
      <p className="mt-2 text-sm leading-6 text-white/62">{body}</p>
    </div>
  );
}
