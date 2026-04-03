"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const SnakeGame = dynamic(() => import("@/components/games/SnakeGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function SnakePage() {
  return <SnakeGame />;
}
