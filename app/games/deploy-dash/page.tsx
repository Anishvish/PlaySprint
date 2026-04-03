"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const DeployDashGame = dynamic(() => import("@/components/games/DeployDashGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function DeployDashPage() {
  return <DeployDashGame />;
}
