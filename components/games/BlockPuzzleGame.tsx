"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { getScoreShareText } from "@/components/games/shared";
import { useSound } from "@/hooks/useSound";
import { readStorage } from "@/lib/storage";

type Cell = 0 | 1;
type Piece = { id: number; shape: [number, number][]; color: string };

const piecePool: Array<Omit<Piece, "id">> = [
  { shape: [[0, 0]], color: "bg-amber-300" },
  { shape: [[0, 0], [1, 0]], color: "bg-emerald-300" },
  { shape: [[0, 0], [0, 1], [1, 1]], color: "bg-pink-300" },
  { shape: [[0, 0], [1, 0], [0, 1], [1, 1]], color: "bg-sky-300" }
];

function createTray() {
  return Array.from({ length: 3 }).map((_, index) => {
    const base = piecePool[Math.floor(Math.random() * piecePool.length)];
    return { ...base, id: Date.now() + index };
  });
}

function emptyBoard() {
  return Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => 0 as Cell));
}

export default function BlockPuzzleGame() {
  const [board, setBoard] = useState<Cell[][]>(() => emptyBoard());
  const [tray, setTray] = useState<Piece[]>(() => createTray());
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["block-puzzle"] ?? 0);
  }, [score]);

  const restart = () => {
    setBoard(emptyBoard());
    setTray(createTray());
    setSelected(null);
    setScore(0);
  };

  const placePiece = (row: number, col: number) => {
    const piece = tray.find((entry) => entry.id === selected);
    if (!piece) {
      return;
    }

    const canPlace = piece.shape.every(([dx, dy]) => {
      const nextRow = row + dy;
      const nextCol = col + dx;
      return nextRow < 8 && nextCol < 8 && !board[nextRow][nextCol];
    });

    if (!canPlace) {
      play("lose");
      return;
    }

    play("click");
    let nextBoard = board.map((line) => [...line]);
    piece.shape.forEach(([dx, dy]) => {
      nextBoard[row + dy][col + dx] = 1;
    });

    const fullRows = nextBoard
      .map((line, index) => ({ full: line.every(Boolean), index }))
      .filter((entry) => entry.full)
      .map((entry) => entry.index);
    const fullCols = Array.from({ length: 8 })
      .map((_, index) => ({
        index,
        full: nextBoard.every((line) => line[index] === 1)
      }))
      .filter((entry) => entry.full)
      .map((entry) => entry.index);

    if (fullRows.length || fullCols.length) {
      play("win");
      nextBoard = nextBoard.map((line, rowIndex) =>
        line.map((cell, colIndex) =>
          fullRows.includes(rowIndex) || fullCols.includes(colIndex) ? 0 : cell
        )
      );
    }

    setBoard(nextBoard);
    setScore((current) => current + piece.shape.length * 10 + (fullRows.length + fullCols.length) * 75);
    const remaining = tray.filter((entry) => entry.id !== piece.id);
    const nextTray = remaining.length ? remaining : createTray();
    setTray(nextTray);
    setSelected(nextTray[0]?.id ?? null);
  };

  useEffect(() => {
    if (!selected && tray[0]) {
      setSelected(tray[0].id);
    }
  }, [selected, tray]);

  const shareText = useMemo(
    () => getScoreShareText("Block Puzzle", score, "🧩"),
    [score]
  );

  return (
    <GameShell
      gameId="block-puzzle"
      scoreLabel="Score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="grid w-full max-w-[420px] grid-cols-8 gap-1">
          {board.map((line, rowIndex) =>
            line.map((cell, colIndex) => (
              <button
                key={`${rowIndex}-${colIndex}`}
                onClick={() => placePiece(rowIndex, colIndex)}
                className={`aspect-square rounded-md ${
                  cell ? "bg-gradient-to-br from-spark to-cyan-200" : "bg-white/10"
                }`}
              />
            ))
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {tray.map((piece) => (
            <button
              key={piece.id}
              onClick={() => setSelected(piece.id)}
              className={`rounded-2xl border p-4 text-left ${
                selected === piece.id ? "border-white bg-white/12" : "border-white/12 bg-white/[0.06]"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">Piece</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {piece.shape.map(([dx, dy], index) => (
                  <span
                    key={`${piece.id}-${index}`}
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${piece.color}`}
                  >
                    <span className="sr-only">{dx},{dy}</span>
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
        <p className="text-sm text-white/60">
          Select a piece, then tap a board cell to place it. Clear rows and columns to keep the grid alive.
        </p>
      </div>
    </GameShell>
  );
}
