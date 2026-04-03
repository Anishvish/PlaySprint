"use client";

import dynamic from "next/dynamic";
import { GamePageFallback } from "@/components/shared/GamePageFallback";

const TicketTriageGame = dynamic(
  () => import("@/components/games/TicketTriageGame"),
  {
    ssr: false,
    loading: () => <GamePageFallback />
  }
);

export default function TicketTriagePage() {
  return <TicketTriageGame />;
}
