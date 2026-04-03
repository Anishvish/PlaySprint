"use client";

import { useEffect, useMemo, useState } from "react";
import { dailyWords } from "@/data/words";
import { GameShell } from "@/components/shared/GameShell";
import { ConfettiBurst } from "@/components/shared/ConfettiBurst";
import { getTodayKey, readStorage } from "@/lib/storage";
import { useSound } from "@/hooks/useSound";

type TileState = "correct" | "present" | "absent";

function getDailyWord() {
  const day = Number(getTodayKey().slice(-2));
  return dailyWords[day % dailyWords.length];
}

function evaluateGuess(guess: string, target: string): TileState[] {
  return guess.split("").map((letter, index) => {
    if (target[index] === letter) {
      return "correct";
    }
    if (target.includes(letter)) {
      return "present";
    }
    return "absent";
  });
}

export default function WordGuessGame() {
  const target = useMemo(() => getDailyWord(), []);
  const [best, setBest] = useState(0);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["word-guess"] ?? 0);
  }, [guesses.length]);

  const submitGuess = () => {
    const guess = input.trim().toUpperCase();
    if (guess.length !== 5 || status !== "playing") {
      return;
    }
    const nextGuesses = [...guesses, guess];
    setGuesses(nextGuesses);
    setInput("");
    if (guess === target) {
      play("win");
      setStatus("won");
      return;
    }
    if (nextGuesses.length >= 6) {
      play("lose");
      setStatus("lost");
    } else {
      play("click");
    }
  };

  const restart = () => {
    setGuesses([]);
    setInput("");
    setStatus("playing");
  };

  const score = status === "won" ? 700 - guesses.length * 80 : 0;
  const shareRows = guesses
    .map((guess) =>
      evaluateGuess(guess, target)
        .map((tile) =>
          tile === "correct" ? "🟩" : tile === "present" ? "🟨" : "⬜"
        )
        .join("")
    )
    .join("\n");
  const shareText = `Word Guess ${status === "won" ? guesses.length : "X"}/6\n${shareRows}\nCan you solve today's word?`;

  return (
    <GameShell
      gameId="word-guess"
      scoreLabel="Daily score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="relative space-y-4">
        <ConfettiBurst show={status === "won"} />
        <div className="grid gap-2">
          {Array.from({ length: 6 }).map((_, rowIndex) => {
            const guess = guesses[rowIndex] ?? "";
            const tiles = guess ? evaluateGuess(guess, target) : [];
            return (
              <div key={rowIndex} className="grid grid-cols-5 gap-2">
                {Array.from({ length: 5 }).map((__, colIndex) => {
                  const letter = guess[colIndex] ?? (rowIndex === guesses.length ? input[colIndex] ?? "" : "");
                  const tile = tiles[colIndex];
                  return (
                    <div
                      key={colIndex}
                      className={`flex aspect-square items-center justify-center rounded-2xl border text-xl font-bold uppercase ${
                        tile === "correct"
                          ? "border-emerald-200/20 bg-emerald-400/70"
                          : tile === "present"
                            ? "border-amber-200/20 bg-amber-300/70 text-ink"
                            : tile === "absent"
                              ? "border-white/10 bg-white/10"
                              : "border-white/12 bg-transparent"
                      }`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <input
            value={input}
            maxLength={5}
            onChange={(event) => setInput(event.target.value.replace(/[^a-z]/gi, "").toUpperCase())}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                submitGuess();
              }
            }}
            className="flex-1 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 uppercase tracking-[0.24em] outline-none"
            placeholder="TYPE"
          />
          <button
            onClick={submitGuess}
            className="rounded-2xl bg-white px-5 py-3 font-bold text-ink"
          >
            Guess
          </button>
        </div>

        <p className="text-sm text-white/65">
          {status === "won" && "Solved. Share the grid and protect the streak."}
          {status === "lost" && `Out of tries. Today's word was ${target}.`}
          {status === "playing" && "Six attempts. Five letters. Daily bragging rights."}
        </p>
      </div>
    </GameShell>
  );
}
