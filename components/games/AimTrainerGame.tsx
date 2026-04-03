"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useTimer } from "@/hooks/useTimer";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Target = { id: number; x: number; y: number; size: number };

export default function AimTrainerGame() {
  const [targets, setTargets] = useState<Target[]>([]);
  const [hits, setHits] = useState(0);
  const [shots, setShots] = useState(0);
  const [started, setStarted] = useState(false);
  const [best, setBest] = useState(0);
  const { seconds, reset } = useTimer(started, 0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["aim-trainer"] ?? 0);
  }, [hits]);

  useEffect(() => {
    if (!started || seconds >= 30) {
      return;
    }
    if (seconds >= 30) {
      return;
    }
    const interval = window.setInterval(() => {
      setTargets((current) => {
        const next = current.slice(-4);
        next.push({
          id: Date.now() + Math.random(),
          x: 10 + Math.random() * 72,
          y: 10 + Math.random() * 72,
          size: 42 - Math.min(seconds * 0.6, 14)
        });
        return next;
      });
    }, 650 - Math.min(seconds * 10, 240));

    return () => window.clearInterval(interval);
  }, [seconds, started]);

  useEffect(() => {
    if (seconds >= 30 && started) {
      setStarted(false);
    }
  }, [seconds, started]);

  const accuracy = shots ? Math.round((hits / shots) * 100) : 100;
  const score = hits * 10 + accuracy;

  const restart = () => {
    setTargets([]);
    setHits(0);
    setShots(0);
    setStarted(true);
    reset(0);
  };

  const handleMiss = () => {
    if (!started) {
      restart();
      return;
    }
    setShots((current) => current + 1);
  };

  const shareText = useMemo(
    () => getScoreShareText("Aim Trainer", `${score} (${accuracy}% acc)`, "🎯"),
    [accuracy, score]
  );

  return (
    <GameShell
      gameId="aim-trainer"
      scoreLabel="Score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Time: {Math.max(0, 30 - seconds)}s</div>
          <div className="rounded-2xl bg-white/10 p-3">Hits: {hits}</div>
          <div className="rounded-2xl bg-white/10 p-3">Accuracy: {accuracy}%</div>
        </div>
        <div
          onClick={handleMiss}
          className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-white/10 bg-[#091425]"
        >
          {!started ? (
            <button
              onClick={restart}
              className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold"
            >
              Tap to start training
            </button>
          ) : null}
          {targets.map((target) => (
            <button
              key={target.id}
              onClick={(event) => {
                event.stopPropagation();
                setShots((current) => current + 1);
                setHits((current) => current + 1);
                play("click");
                setTargets((current) => current.filter((entry) => entry.id !== target.id));
              }}
              className="absolute rounded-full border-4 border-white/20 bg-gradient-to-br from-rose-400 to-amber-200"
              style={{
                left: `${target.x}%`,
                top: `${target.y}%`,
                width: target.size,
                height: target.size,
                transform: "translate(-50%, -50%)"
              }}
            />
          ))}
          {seconds >= 30 ? (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/80 text-center">
              <div>
                <p className="font-display text-3xl font-bold">Session complete</p>
                <p className="mt-3 text-white/70">Restart for another 30-second burst.</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </GameShell>
  );
}
