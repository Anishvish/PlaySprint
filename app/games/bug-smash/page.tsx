"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const BugSmashGame = dynamic(() => import("@/components/games/BugSmashGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function BugSmashPage() {
  return <BugSmashGame />;
}
