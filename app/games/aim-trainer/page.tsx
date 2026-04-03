"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const AimTrainerGame = dynamic(() => import("@/components/games/AimTrainerGame"), {
  ssr: false,
  loading: () => <GamePageFallback />
});

export default function AimTrainerPage() {
  return <AimTrainerGame />;
}
