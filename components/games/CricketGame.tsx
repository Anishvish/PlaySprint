"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Shot = {
  label: string;
  risk: number;
  power: number;
  note: string;
};

const shots: Shot[] = [
  { label: "Defend", risk: 0.08, power: 1, note: "Safe hands and sharp singles." },
  { label: "Drive", risk: 0.18, power: 2, note: "Balanced push through the covers." },
  { label: "Pull", risk: 0.26, power: 4, note: "Back-foot swing for boundary pressure." },
  { label: "Slog", risk: 0.38, power: 6, note: "All-in hit for crowd noise." }
];

const ballLines = [
  "Short ball climbing at your shoulder.",
  "Full toss begging for punishment.",
  "Late inswinger aiming at the pads.",
  "Wide slower ball outside off.",
  "Yorker on middle and leg."
];

export default function CricketGame() {
  const [best, setBest] = useState(0);
  const [score, setScore] = useState(0);
  const [balls, setBalls] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [commentary, setCommentary] = useState(
    "Six balls. One mini over. Pick your shot and try to finish with a highlight reel."
  );
  const [line, setLine] = useState(ballLines[0]);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores.cricket ?? 0);
  }, [score]);

  const finished = balls >= 6 || wickets >= 2;

  const restart = () => {
    setScore(0);
    setBalls(0);
    setWickets(0);
    setLine(ballLines[Math.floor(Math.random() * ballLines.length)]);
    setCommentary(
      "Fresh over. Read the line, trust your shot, and keep the bat hot."
    );
  };

  const playBall = (shot: Shot) => {
    if (finished) {
      return;
    }

    const outcomeRoll = Math.random();
    setLine(ballLines[Math.floor(Math.random() * ballLines.length)]);
    setBalls((value) => value + 1);

    if (outcomeRoll < shot.risk) {
      setWickets((value) => value + 1);
      setCommentary(`${shot.label} missed. Wicket down under pressure.`);
      play("lose");
      return;
    }

    const runRoll = Math.random();
    let runs = 0;
    if (runRoll > 0.92) {
      runs = Math.min(6, shot.power + 2);
    } else if (runRoll > 0.72) {
      runs = shot.power;
    } else if (runRoll > 0.35) {
      runs = Math.max(1, shot.power - 1);
    }

    setScore((value) => value + runs);
    setCommentary(
      runs === 0
        ? `${shot.label} finds the fielder. Dot ball.`
        : `${shot.label} lands for ${runs} run${runs > 1 ? "s" : ""}.`
    );
    play(runs >= 4 ? "win" : "click");
  };

  const shareText = useMemo(
    () => getScoreShareText("Street Cricket", `${score} runs in ${balls} balls`, "\u{1F3CF}"),
    [balls, score]
  );

  return (
    <GameShell
      gameId="cricket"
      scoreLabel="Runs"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="grid h-full gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel-muted relative min-h-[58vh] overflow-hidden p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(70,199,111,0.32),transparent_42%),linear-gradient(180deg,rgba(34,102,54,0.25),transparent_24%),linear-gradient(180deg,#1c5b2f_0%,#0e331b_100%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/20 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">Mini over</p>
                <p className="mt-1 font-display text-3xl font-bold">
                  {score}/{wickets}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">Balls</p>
                <p className="mt-1 font-display text-3xl font-bold">{balls}/6</p>
              </div>
            </div>

            <div className="mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[7rem] shadow-2xl shadow-black/30 sm:h-64 sm:w-64 sm:text-[9rem]">
              {"\u{1F3CF}"}
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/25 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">Bowler says</p>
              <p className="mt-2 text-base font-semibold text-white/92">{line}</p>
              <p className="mt-3 text-sm leading-6 text-white/70">{commentary}</p>
            </div>
          </div>
        </div>

        <div className="grid content-start gap-3">
          {shots.map((shot) => (
            <button
              key={shot.label}
              onClick={() => playBall(shot)}
              disabled={finished}
              className="rounded-[26px] border border-white/10 bg-white/[0.08] p-4 text-left transition hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-2xl font-bold">{shot.label}</p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  power {shot.power}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-white/65">{shot.note}</p>
            </button>
          ))}
          {finished ? (
            <div className="rounded-[26px] border border-white/10 bg-white/[0.08] p-4">
              <p className="font-display text-2xl font-bold">Over complete</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {wickets >= 2
                  ? "The innings collapsed early. Restart and take cleaner shots."
                  : "Nice burst. Restart for another six-ball chase."}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </GameShell>
  );
}
