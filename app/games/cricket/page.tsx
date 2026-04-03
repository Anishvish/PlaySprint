"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const CricketGame = dynamic(() => import("@/components/games/CricketGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function CricketPage() {
  return <CricketGame />;
}
