"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Phase = "idle" | "waiting" | "ready" | "finished" | "too-soon";

export default function ReactionGame() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [best, setBest] = useState(0);
  const [reaction, setReaction] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores.reaction ?? 0);
  }, [reaction]);

  const startRound = () => {
    setPhase("waiting");
    setReaction(0);
    const delay = 1200 + Math.random() * 1800;
    window.setTimeout(() => {
      setStartTime(performance.now());
      setPhase("ready");
    }, delay);
  };

  const handleTap = () => {
    if (phase === "idle" || phase === "finished" || phase === "too-soon") {
      play("click");
      startRound();
      return;
    }

    if (phase === "waiting") {
      play("lose");
      setPhase("too-soon");
      return;
    }

    const value = Math.round(performance.now() - startTime);
    play(value < 260 ? "win" : "click");
    setReaction(value);
    setPhase("finished");
  };

  const shareText = useMemo(
    () => getScoreShareText("Reaction Time", reaction || "??", "⚡"),
    [reaction]
  );

  return (
    <GameShell
      gameId="reaction"
      scoreLabel="Best tap"
      score={reaction || "--"}
      best={best}
      shareText={shareText}
      onRestart={startRound}
    >
      <button
        onClick={handleTap}
        className={`relative flex min-h-[360px] w-full items-center justify-center rounded-[28px] border border-white/10 p-6 text-center transition ${
          phase === "ready"
            ? "bg-emerald-400/80 text-ink"
            : phase === "too-soon"
              ? "bg-rose-500/70"
              : "bg-sky-400/20"
        }`}
      >
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-white/60">
            Reaction test
          </p>
          <p className="mt-4 font-display text-4xl font-bold">
            {phase === "idle" && "Tap to start"}
            {phase === "waiting" && "Wait for green"}
            {phase === "ready" && "TAP NOW"}
            {phase === "too-soon" && "Too soon"}
            {phase === "finished" && `${reaction} ms`}
          </p>
          <p className="mt-3 text-sm text-white/75">
            {phase === "finished"
              ? reaction < 250
                ? "Lightning fast."
                : "Solid reflexes. Run it back."
              : "Perfect for quick rematches and shareable flexes."}
          </p>
        </div>
      </button>
    </GameShell>
  );
}
