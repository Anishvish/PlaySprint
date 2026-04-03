"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { ConfettiBurst } from "@/components/shared/ConfettiBurst";
import { useTimer } from "@/hooks/useTimer";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

const icons = ["⚡", "🎮", "🔥", "🎯", "🧠", "💎"];

type Card = {
  id: number;
  icon: string;
  matched: boolean;
};

function buildDeck() {
  return [...icons, ...icons]
    .map((icon, index) => ({ id: index + 1, icon, matched: false }))
    .sort(() => Math.random() - 0.5);
}

export default function MemoryGame() {
  const [best, setBest] = useState(0);
  const [deck, setDeck] = useState<Card[]>(() => buildDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const { seconds, reset } = useTimer(!won, 0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores.memory ?? 0);
  }, [moves, seconds]);

  useEffect(() => {
    if (flipped.length !== 2) {
      return;
    }
    const [firstId, secondId] = flipped;
    const first = deck.find((card) => card.id === firstId);
    const second = deck.find((card) => card.id === secondId);
    if (!first || !second) {
      return;
    }

    if (first.icon === second.icon) {
      play("win");
      setDeck((current) =>
        current.map((card) =>
          card.id === firstId || card.id === secondId ? { ...card, matched: true } : card
        )
      );
      setFlipped([]);
      return;
    }

    play("click");
    const timeout = window.setTimeout(() => setFlipped([]), 650);
    return () => window.clearTimeout(timeout);
  }, [deck, flipped, play]);

  useEffect(() => {
    if (deck.every((card) => card.matched)) {
      setWon(true);
    }
  }, [deck]);

  const handleFlip = (id: number) => {
    if (flipped.includes(id) || flipped.length >= 2) {
      return;
    }
    setMoves((current) => current + 1);
    setFlipped((current) => [...current, id]);
  };

  const restart = () => {
    setDeck(buildDeck());
    setFlipped([]);
    setMoves(0);
    setWon(false);
    reset(0);
  };

  const score = Math.max(1000 - moves * 28 - seconds * 10, 120);
  const shareText = useMemo(
    () => getScoreShareText("Memory Flip", `${moves} moves in ${seconds}s`, "🃏"),
    [moves, seconds]
  );

  return (
    <GameShell
      gameId="memory"
      scoreLabel="Score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="relative space-y-4">
        <ConfettiBurst show={won} />
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-white/10 p-3">Moves: {moves}</div>
          <div className="rounded-2xl bg-white/10 p-3">Time: {seconds}s</div>
          <div className="rounded-2xl bg-white/10 p-3">Pairs: {deck.filter((c) => c.matched).length / 2}/6</div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {deck.map((card) => {
            const open = flipped.includes(card.id) || card.matched;
            return (
              <button
                key={card.id}
                onClick={() => handleFlip(card.id)}
                className={`aspect-square rounded-[22px] border text-3xl transition ${
                  open
                    ? "border-white/10 bg-gradient-to-br from-spark/90 to-cyan-200/70 text-ink"
                    : "border-white/12 bg-white/10"
                }`}
              >
                {open ? card.icon : "?"}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
