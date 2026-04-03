"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const IdleClickerGame = dynamic(
  () => import("@/components/games/IdleClickerGame"),
  {
    ssr: false,
    loading: () => <GamePageFallback />
  }
);

export default function IdleClickerPage() {
  return <IdleClickerGame />;
}
