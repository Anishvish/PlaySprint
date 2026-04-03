"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useGameLoop } from "@/hooks/useGameLoop";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Obstacle = { x: number; width: number; height: number };

export default function RunnerGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [running, setRunning] = useState(true);
  const playerRef = useRef({ y: 0, velocity: 0 });
  const obstaclesRef = useRef<Obstacle[]>([]);
  const spawnRef = useRef(0);
  const speedRef = useRef(5.5);
  const { play } = useSound();

  const jump = () => {
    if (!running) {
      return;
    }
    if (playerRef.current.y === 0) {
      playerRef.current.velocity = 12;
      play("click");
    }
  };

  const restart = () => {
    playerRef.current = { y: 0, velocity: 0 };
    obstaclesRef.current = [];
    spawnRef.current = 0;
    speedRef.current = 5.5;
    setScore(0);
    setRunning(true);
  };

  useEffect(() => {
    setBest(readStorage().high_scores.runner ?? 0);
  }, [score]);

  useKeyboard((event) => {
    if (event.code === "Space" || event.key === "ArrowUp") {
      event.preventDefault();
      jump();
    }
  });

  useGameLoop(
    (delta) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return;
      }

      const dt = delta / 16.67;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#08111F";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (running) {
        playerRef.current.velocity -= 0.75 * dt;
        playerRef.current.y = Math.max(0, playerRef.current.y + playerRef.current.velocity * dt);
        if (playerRef.current.y === 0 && playerRef.current.velocity < 0) {
          playerRef.current.velocity = 0;
        }

        spawnRef.current += delta;
        if (spawnRef.current > 1100 - Math.min(score * 3, 600)) {
          spawnRef.current = 0;
          obstaclesRef.current.push({
            x: canvas.width + 40,
            width: 20 + Math.random() * 24,
            height: 26 + Math.random() * 30
          });
        }

        obstaclesRef.current = obstaclesRef.current
          .map((obstacle) => ({ ...obstacle, x: obstacle.x - speedRef.current * dt }))
          .filter((obstacle) => obstacle.x + obstacle.width > -20);

        const player = {
          x: 56,
          y: canvas.height - 44 - playerRef.current.y,
          width: 28,
          height: 28
        };

        const collided = obstaclesRef.current.some(
          (obstacle) =>
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y + player.height > canvas.height - 28 - obstacle.height
        );

        if (collided) {
          play("lose");
          setRunning(false);
        } else {
          speedRef.current += 0.0025 * dt;
          setScore((current) => current + 1);
        }
      }

      ctx.fillStyle = "#263a65";
      ctx.fillRect(0, canvas.height - 28, canvas.width, 28);
      ctx.fillStyle = "#F8C84B";
      ctx.fillRect(56, canvas.height - 44 - playerRef.current.y, 28, 28);

      ctx.fillStyle = "#F04F88";
      obstaclesRef.current.forEach((obstacle) => {
        ctx.fillRect(obstacle.x, canvas.height - 28 - obstacle.height, obstacle.width, obstacle.height);
      });

      if (!running) {
        ctx.fillStyle = "rgba(8,17,31,0.65)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Crash", canvas.width / 2, canvas.height / 2 - 4);
        ctx.font = "14px sans-serif";
        ctx.fillText("Restart to chase a longer sprint", canvas.width / 2, canvas.height / 2 + 24);
      }
    },
    true
  );

  const shareText = useMemo(
    () => getScoreShareText("Runner Distance", score, "🏃🔥"),
    [score]
  );

  return (
    <GameShell
      gameId="runner"
      scoreLabel="Distance"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <canvas
          ref={canvasRef}
          width={540}
          height={300}
          onClick={jump}
          className="w-full rounded-[20px] border border-white/10 bg-[#08111F]"
        />
        <button
          onClick={jump}
          className="w-full rounded-2xl bg-white/10 p-3 font-bold text-white sm:hidden"
        >
          Tap to jump
        </button>
      </div>
    </GameShell>
  );
}
