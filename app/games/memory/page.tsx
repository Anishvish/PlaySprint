"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const MemoryGame = dynamic(() => import("@/components/games/MemoryGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function MemoryPage() {
  return <MemoryGame />;
}
