"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Step = {
  prompt: string;
  options: string[];
  correct: string;
};

const steps: Step[] = [
  {
    prompt: "Build failed on main right before release.",
    options: ["Deploy anyway", "Fix CI first", "Delete the test suite"],
    correct: "Fix CI first"
  },
  {
    prompt: "Error rate jumps after rollout.",
    options: ["Rollback", "Tweet through it", "Blame caching"],
    correct: "Rollback"
  },
  {
    prompt: "Staging looks clean and smoke tests pass.",
    options: ["Ship to prod", "Wait three weeks", "Mute alerts"],
    correct: "Ship to prod"
  },
  {
    prompt: "Secrets are missing in the environment.",
    options: ["Patch env config", "Hardcode them", "Skip auth"],
    correct: "Patch env config"
  }
];

export default function DeployDashGame() {
  const [best, setBest] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [deck, setDeck] = useState<Step[]>(() => [...steps].sort(() => Math.random() - 0.5));
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["deploy-dash"] ?? 0);
  }, [score]);

  const current = deck[index];

  const restart = () => {
    setDeck([...steps].sort(() => Math.random() - 0.5));
    setIndex(0);
    setScore(0);
    setStreak(0);
  };

  const choose = (option: string) => {
    if (!current) {
      return;
    }
    const correct = option === current.correct;
    if (correct) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((value) => value + 120 + nextStreak * 20);
      play("win");
    } else {
      setStreak(0);
      setScore((value) => Math.max(0, value - 40));
      play("lose");
    }
    setIndex((value) => value + 1);
  };

  const shareText = useMemo(
    () => getScoreShareText("Deploy Dash", score, "🚀"),
    [score]
  );

  return (
    <GameShell
      gameId="deploy-dash"
      scoreLabel="Release score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Scenario: {Math.min(index + 1, deck.length)}/{deck.length}</div>
          <div className="rounded-2xl bg-white/10 p-3">Streak: {streak}</div>
          <div className="rounded-2xl bg-white/10 p-3">Score: {score}</div>
        </div>
        {current ? (
          <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-violet-400/15 to-rose-300/10 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">Release room</p>
            <h2 className="mt-3 font-display text-3xl font-bold">{current.prompt}</h2>
            <div className="mt-6 grid gap-3">
              {current.options.map((option) => (
                <button
                  key={option}
                  onClick={() => choose(option)}
                  className="rounded-2xl border border-white/12 bg-white/[0.08] px-4 py-4 text-left font-semibold transition hover:bg-white/12"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-8 text-center">
            <p className="font-display text-3xl font-bold">Release complete</p>
            <p className="mt-3 text-white/70">No pager duty tonight. Run it again for a better streak.</p>
          </div>
        )}
      </div>
    </GameShell>
  );
}
