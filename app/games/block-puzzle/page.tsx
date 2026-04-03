"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const BlockPuzzleGame = dynamic(
  () => import("@/components/games/BlockPuzzleGame"),
  {
    ssr: false,
    loading: () => <GamePageFallback />
  }
);

export default function BlockPuzzlePage() {
  return <BlockPuzzleGame />;
}
