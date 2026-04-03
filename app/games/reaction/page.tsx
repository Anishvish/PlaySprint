"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const ReactionGame = dynamic(() => import("@/components/games/ReactionGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function ReactionPage() {
  return <ReactionGame />;
}
