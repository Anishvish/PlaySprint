"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const WordGuessGame = dynamic(() => import("@/components/games/WordGuessGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function WordGuessPage() {
  return <WordGuessGame />;
}
