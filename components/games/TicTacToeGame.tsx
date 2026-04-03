"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Cell = "X" | "O" | null;

const winLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function getWinner(board: Cell[]) {
  for (const [a, b, c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function chooseAiMove(board: Cell[]) {
  const open = board
    .map((cell, index) => (cell === null ? index : -1))
    .filter((index) => index >= 0);

  const findLineMove = (player: "X" | "O") => {
    for (const [a, b, c] of winLines) {
      const marks = [board[a], board[b], board[c]].filter((cell) => cell === player).length;
      const empties = [a, b, c].filter((index) => board[index] === null);
      if (marks === 2 && empties.length === 1) {
        return empties[0];
      }
    }
    return null;
  };

  return (
    findLineMove("O") ??
    findLineMove("X") ??
    (board[4] === null ? 4 : null) ??
    open[Math.floor(Math.random() * open.length)]
  );
}

export default function TicTacToeGame() {
  const [best, setBest] = useState(0);
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [wins, setWins] = useState(0);
  const [status, setStatus] = useState("Your move");
  const { play } = useSound();

  const winner = getWinner(board);
  const draw = !winner && board.every(Boolean);

  useEffect(() => {
    setBest(readStorage().high_scores["tic-tac-toe"] ?? 0);
  }, [wins]);

  useEffect(() => {
    if (winner === "X") {
      setWins((value) => value + 1);
      setStatus("You won the round.");
      play("win");
      return;
    }
    if (winner === "O") {
      setStatus("AI closed the board.");
      play("lose");
      return;
    }
    if (draw) {
      setStatus("Draw game. Run it back.");
      play("click");
      return;
    }

    const xCount = board.filter((cell) => cell === "X").length;
    const oCount = board.filter((cell) => cell === "O").length;
    if (xCount <= oCount) {
      setStatus("Your move");
      return;
    }

    setStatus("AI is thinking...");
    const timeout = window.setTimeout(() => {
      const move = chooseAiMove(board);
      if (move === undefined || move === null) {
        return;
      }
      setBoard((current) => {
        if (current[move] !== null) {
          return current;
        }
        const next = [...current];
        next[move] = "O";
        return next;
      });
    }, 360);

    return () => window.clearTimeout(timeout);
  }, [board, draw, play, winner]);

  const restart = () => {
    setBoard(Array(9).fill(null));
    setStatus("Your move");
  };

  const placeMark = (index: number) => {
    if (board[index] || winner || draw) {
      return;
    }
    const xCount = board.filter((cell) => cell === "X").length;
    const oCount = board.filter((cell) => cell === "O").length;
    if (xCount > oCount) {
      return;
    }

    play("click");
    setBoard((current) => {
      const next = [...current];
      next[index] = "X";
      return next;
    });
  };

  const shareText = useMemo(
    () => getScoreShareText("Tic Tac Toe", `${wins} winning rounds`, "\u274C"),
    [wins]
  );

  return (
    <GameShell
      gameId="tic-tac-toe"
      scoreLabel="Wins"
      score={wins}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="grid h-full gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="panel-muted flex min-h-[58vh] flex-col items-center justify-center p-4 sm:p-6">
          <div className="mb-4 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">Solo mode</p>
            <p className="mt-2 font-display text-3xl font-bold sm:text-4xl">{status}</p>
          </div>
          <div className="grid w-full max-w-[620px] grid-cols-3 gap-3">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => placeMark(index)}
                className="aspect-square rounded-[26px] border border-white/10 bg-white/[0.08] text-4xl font-display font-bold transition hover:bg-white/[0.12] sm:text-6xl"
              >
                {cell}
              </button>
            ))}
          </div>
        </div>

        <div className="grid content-start gap-4">
          <div className="panel-muted p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">How to win</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-white/70">
              <li>Take the center when it is free.</li>
              <li>Block two-in-a-row before the AI closes the line.</li>
              <li>Restart instantly to chase a longer win count.</li>
            </ul>
          </div>
          <div className="panel-muted p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">Round readout</p>
            <p className="mt-3 text-sm leading-6 text-white/70">
              You play as <span className="font-bold text-white">X</span>. The AI
              responds as <span className="font-bold text-white">O</span>.
            </p>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
