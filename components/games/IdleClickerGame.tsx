"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { ConfettiBurst } from "@/components/shared/ConfettiBurst";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

export default function IdleClickerGame() {
  const [best, setBest] = useState(0);
  const [points, setPoints] = useState(0);
  const [tapPower, setTapPower] = useState(1);
  const [autoRate, setAutoRate] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["idle-clicker"] ?? 0);
  }, [points]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPoints((current) => current + autoRate);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [autoRate]);

  const restart = () => {
    setPoints(0);
    setTapPower(1);
    setAutoRate(0);
  };

  const tapUpgradeCost = tapPower * 25;
  const autoUpgradeCost = (autoRate + 1) * 45;

  const shareText = useMemo(
    () => getScoreShareText("Idle Clicker", points, "💸"),
    [points]
  );

  return (
    <GameShell
      gameId="idle-clicker"
      scoreLabel="Bank"
      score={points}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="relative space-y-4">
        <ConfettiBurst show={points > 0 && points % 100 < tapPower} />
        <button
          onClick={() => {
            play("click");
            setPoints((current) => current + tapPower);
          }}
          className="flex min-h-[280px] w-full items-center justify-center rounded-[28px] bg-gradient-to-br from-amber-200 via-yellow-300 to-orange-300 font-display text-4xl font-bold text-ink shadow-lg shadow-amber-400/20"
        >
          Tap for +{tapPower}
        </button>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            onClick={() => {
              if (points < tapUpgradeCost) {
                return;
              }
              setPoints((current) => current - tapUpgradeCost);
              setTapPower((current) => current + 1);
              play("win");
            }}
            className="rounded-2xl bg-white/10 p-4 text-left"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-white/50">Upgrade</p>
            <p className="mt-2 font-bold">Tap Power +1</p>
            <p className="mt-1 text-sm text-white/60">Cost: {tapUpgradeCost}</p>
          </button>
          <button
            onClick={() => {
              if (points < autoUpgradeCost) {
                return;
              }
              setPoints((current) => current - autoUpgradeCost);
              setAutoRate((current) => current + 1);
              play("win");
            }}
            className="rounded-2xl bg-white/10 p-4 text-left"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-white/50">Upgrade</p>
            <p className="mt-2 font-bold">Auto Printer +1/sec</p>
            <p className="mt-1 text-sm text-white/60">Cost: {autoUpgradeCost}</p>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Tap power: {tapPower}</div>
          <div className="rounded-2xl bg-white/10 p-3">Auto rate: {autoRate}/sec</div>
        </div>
      </div>
    </GameShell>
  );
}
