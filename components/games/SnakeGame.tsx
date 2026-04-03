"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useGameLoop } from "@/hooks/useGameLoop";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Point = { x: number; y: number };
type Direction = "up" | "down" | "left" | "right";

const gridSize = 18;

function randomFood(snake: Point[]) {
  let next = { x: 0, y: 0 };
  do {
    next = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize)
    };
  } while (snake.some((segment) => segment.x === next.x && segment.y === next.y));
  return next;
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [best, setBest] = useState(0);
  const [score, setScore] = useState(0);
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(true);
  const snakeRef = useRef<Point[]>([
    { x: 8, y: 9 },
    { x: 7, y: 9 },
    { x: 6, y: 9 }
  ]);
  const directionRef = useRef<Direction>("right");
  const nextDirectionRef = useRef<Direction>("right");
  const foodRef = useRef<Point>({ x: 13, y: 9 });
  const speedRef = useRef(220);
  const accumulatorRef = useRef(0);
  const { play } = useSound();

  const restart = () => {
    snakeRef.current = [
      { x: 8, y: 9 },
      { x: 7, y: 9 },
      { x: 6, y: 9 }
    ];
    directionRef.current = "right";
    nextDirectionRef.current = "right";
    foodRef.current = { x: 13, y: 9 };
    speedRef.current = 220;
    accumulatorRef.current = 0;
    setScore(0);
    setTick((value) => value + 1);
    setRunning(true);
  };

  useEffect(() => {
    setBest(readStorage().high_scores.snake ?? 0);
  }, [tick]);

  useKeyboard((event) => {
    const map: Record<string, Direction> = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
      w: "up",
      a: "left",
      s: "down",
      d: "right"
    };
    const next = map[event.key];
    if (!next) {
      return;
    }

    const current = directionRef.current;
    const invalid =
      (current === "up" && next === "down") ||
      (current === "down" && next === "up") ||
      (current === "left" && next === "right") ||
      (current === "right" && next === "left");

    if (!invalid) {
      nextDirectionRef.current = next;
    }
  });

  useGameLoop(
    (delta) => {
      if (!running) {
        return;
      }

      accumulatorRef.current += delta;
      if (accumulatorRef.current < speedRef.current) {
        draw();
        return;
      }

      accumulatorRef.current = 0;
      directionRef.current = nextDirectionRef.current;
      const head = snakeRef.current[0];
      const movement = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 }
      }[directionRef.current];

      const nextHead = { x: head.x + movement.x, y: head.y + movement.y };
      const hitWall =
        nextHead.x < 0 ||
        nextHead.x >= gridSize ||
        nextHead.y < 0 ||
        nextHead.y >= gridSize;
      const hitSelf = snakeRef.current.some(
        (segment) => segment.x === nextHead.x && segment.y === nextHead.y
      );

      if (hitWall || hitSelf) {
        play("lose");
        setRunning(false);
        draw();
        return;
      }

      const nextSnake = [nextHead, ...snakeRef.current];
      if (nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y) {
        const nextScore = score + 10;
        play("win");
        setScore(nextScore);
        speedRef.current = Math.max(90, speedRef.current - 8);
        foodRef.current = randomFood(nextSnake);
      } else {
        nextSnake.pop();
      }

      snakeRef.current = nextSnake;
      draw();
    },
    true
  );

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const size = canvas.width / gridSize;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#07101d";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#18263f";

    for (let x = 0; x < gridSize; x += 1) {
      for (let y = 0; y < gridSize; y += 1) {
        context.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
      }
    }

    context.fillStyle = "#F04F88";
    context.beginPath();
    context.arc(
      foodRef.current.x * size + size / 2,
      foodRef.current.y * size + size / 2,
      size * 0.32,
      0,
      Math.PI * 2
    );
    context.fill();

    snakeRef.current.forEach((segment, index) => {
      context.fillStyle = index === 0 ? "#F8C84B" : "#36D7B7";
      context.fillRect(segment.x * size + 2, segment.y * size + 2, size - 4, size - 4);
    });

    if (!running) {
      context.fillStyle = "rgba(8, 17, 31, 0.72)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#ffffff";
      context.font = "bold 36px sans-serif";
      context.textAlign = "center";
      context.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 20);
      context.font = "20px sans-serif";
      context.fillText(
        "Tap restart for another run",
        canvas.width / 2,
        canvas.height / 2 + 18
      );
    }
  };

  useEffect(() => {
    draw();
  }, [running, score, tick]);

  const shareText = useMemo(
    () => getScoreShareText("Snake Score", score, "\u{1F40D}\u{1F525}"),
    [score]
  );

  return (
    <GameShell
      gameId="snake"
      scoreLabel="Score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <canvas
          ref={canvasRef}
          width={720}
          height={720}
          className="aspect-square w-full rounded-[24px] border border-white/10 bg-[#07101d]"
        />
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {[
            ["Left", "left"],
            ["Up", "up"],
            ["Right", "right"],
            ["Down", "down"]
          ].map(([label, direction]) => (
            <button
              key={direction}
              onClick={() => {
                nextDirectionRef.current = direction as Direction;
              }}
              className="rounded-2xl bg-white/10 p-3 text-base font-bold"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
