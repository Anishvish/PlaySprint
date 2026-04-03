"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { useTimer } from "@/hooks/useTimer";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Bug = {
  id: number;
  x: number;
  y: number;
  hp: number;
};

export default function BugSmashGame() {
  const [best, setBest] = useState(0);
  const [started, setStarted] = useState(false);
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [hits, setHits] = useState(0);
  const [escapes, setEscapes] = useState(0);
  const { seconds, reset } = useTimer(started, 0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["bug-smash"] ?? 0);
  }, [hits, escapes]);

  useEffect(() => {
    if (!started || seconds >= 30) {
      return;
    }

    const spawn = window.setInterval(() => {
      setBugs((current) => [
        ...current.slice(-7),
        {
          id: Date.now() + Math.random(),
          x: 8 + Math.random() * 80,
          y: 12 + Math.random() * 72,
          hp: Math.random() > 0.74 ? 2 : 1
        }
      ]);
    }, 520);

    const decay = window.setInterval(() => {
      setBugs((current) => {
        const survivors = current.slice(1);
        if (current.length > survivors.length) {
          setEscapes((value) => value + 1);
        }
        return survivors;
      });
    }, 950);

    return () => {
      window.clearInterval(spawn);
      window.clearInterval(decay);
    };
  }, [seconds, started]);

  useEffect(() => {
    if (seconds >= 30 && started) {
      setStarted(false);
      setBugs([]);
    }
  }, [seconds, started]);

  const restart = () => {
    setStarted(true);
    setBugs([]);
    setHits(0);
    setEscapes(0);
    reset(0);
  };

  const score = Math.max(hits * 18 - escapes * 12, 0);
  const shareText = useMemo(
    () => getScoreShareText("Bug Smash", `${score} from ${hits} fixes`, "🐞"),
    [hits, score]
  );

  return (
    <GameShell
      gameId="bug-smash"
      scoreLabel="Fixes"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Time: {Math.max(0, 30 - seconds)}s</div>
          <div className="rounded-2xl bg-white/10 p-3">Hits: {hits}</div>
          <div className="rounded-2xl bg-white/10 p-3">Escapes: {escapes}</div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-white/10 bg-[#08111F]">
          <div className="absolute inset-x-0 top-0 flex items-center gap-2 border-b border-white/10 bg-[#102342] px-4 py-3 text-xs uppercase tracking-[0.24em] text-white/55">
            editor.tsx
            <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[10px] text-emerald-200">Build stable</span>
          </div>
          {!started ? (
            <button
              onClick={restart}
              className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold"
            >
              Start bug bash
            </button>
          ) : null}
          {bugs.map((bug) => (
            <button
              key={bug.id}
              onClick={() => {
                play("click");
                if (bug.hp === 1) {
                  setBugs((current) => current.filter((entry) => entry.id !== bug.id));
                  setHits((value) => value + 1);
                } else {
                  setBugs((current) =>
                    current.map((entry) =>
                      entry.id === bug.id ? { ...entry, hp: entry.hp - 1 } : entry
                    )
                  );
                }
              }}
              className="absolute rounded-full border border-white/20 bg-gradient-to-br from-rose-400 to-orange-300 text-2xl"
              style={{
                left: `${bug.x}%`,
                top: `${bug.y}%`,
                width: bug.hp === 2 ? 58 : 46,
                height: bug.hp === 2 ? 58 : 46,
                transform: "translate(-50%, -50%)"
              }}
            >
              🐞
            </button>
          ))}
          {seconds >= 30 ? (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/85 text-center">
              <div>
                <p className="font-display text-3xl font-bold">Sprint closed</p>
                <p className="mt-2 text-white/70">Ship the patch and run another round.</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </GameShell>
  );
}
