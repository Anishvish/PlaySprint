"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const RunnerGame = dynamic(() => import("@/components/games/RunnerGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function RunnerPage() {
  return <RunnerGame />;
}
