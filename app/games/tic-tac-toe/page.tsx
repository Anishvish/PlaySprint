"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const TicTacToeGame = dynamic(
  () => import("@/components/games/TicTacToeGame"),
  {
    ssr: false,
    loading: () => <GamePageFallback />
  }
);

export default function TicTacToePage() {
  return <TicTacToeGame />;
}
