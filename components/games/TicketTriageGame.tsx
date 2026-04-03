"use client";

import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@/components/shared/GameShell";
import { useSound } from "@/hooks/useSound";
import { getScoreShareText } from "@/components/games/shared";
import { readStorage } from "@/lib/storage";

type Bucket = "now" | "soon" | "later";
type Ticket = {
  id: number;
  title: string;
  detail: string;
  expected: Bucket;
};

const ticketPool: Omit<Ticket, "id">[] = [
  { title: "Payments 500 spike", detail: "Checkout failures climbing fast", expected: "now" },
  { title: "Dark mode typo", detail: "Footer copy needs a polish pass", expected: "later" },
  { title: "CPU alerts warning", detail: "Trend rising but traffic still normal", expected: "soon" },
  { title: "Login loop in prod", detail: "Users cannot access dashboard", expected: "now" },
  { title: "Analytics tag request", detail: "Marketing needs a new campaign event", expected: "soon" },
  { title: "Refactor old helper", detail: "No active incidents, just cleanup", expected: "later" }
];

function makeQueue() {
  return ticketPool
    .map((ticket, index) => ({ ...ticket, id: Date.now() + index }))
    .sort(() => Math.random() - 0.5);
}

export default function TicketTriageGame() {
  const [best, setBest] = useState(0);
  const [queue, setQueue] = useState<Ticket[]>(() => makeQueue());
  const [current, setCurrent] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [combo, setCombo] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    setBest(readStorage().high_scores["ticket-triage"] ?? 0);
  }, [correct, combo]);

  const ticket = queue[current];

  const restart = () => {
    setQueue(makeQueue());
    setCurrent(0);
    setCorrect(0);
    setCombo(0);
  };

  const answer = (bucket: Bucket) => {
    if (!ticket) {
      return;
    }
    const hit = ticket.expected === bucket;
    if (hit) {
      setCorrect((value) => value + 1);
      setCombo((value) => value + 1);
      play("win");
    } else {
      setCombo(0);
      play("lose");
    }
    setCurrent((value) => value + 1);
  };

  const score = correct * 100 + combo * 25;
  const shareText = useMemo(
    () => getScoreShareText("Ticket Triage", `${score} (${correct}/${queue.length})`, "🗂️"),
    [correct, queue.length, score]
  );

  return (
    <GameShell
      gameId="ticket-triage"
      scoreLabel="Ops score"
      score={score}
      best={best}
      shareText={shareText}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Done: {current}/{queue.length}</div>
          <div className="rounded-2xl bg-white/10 p-3">Correct: {correct}</div>
          <div className="rounded-2xl bg-white/10 p-3">Combo: {combo}</div>
        </div>
        {ticket ? (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">Incoming ticket</p>
            <h2 className="mt-3 font-display text-3xl font-bold">{ticket.title}</h2>
            <p className="mt-3 text-white/70">{ticket.detail}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button onClick={() => answer("now")} className="rounded-2xl bg-rose-400/80 p-4 font-bold text-ink">
                Fix Now
              </button>
              <button onClick={() => answer("soon")} className="rounded-2xl bg-amber-300/90 p-4 font-bold text-ink">
                Queue Soon
              </button>
              <button onClick={() => answer("later")} className="rounded-2xl bg-cyan-300/90 p-4 font-bold text-ink">
                Park Later
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-8 text-center">
            <p className="font-display text-3xl font-bold">Inbox cleared</p>
            <p className="mt-3 text-white/70">Great triage. Restart for a fresh ticket storm.</p>
          </div>
        )}
      </div>
    </GameShell>
  );
}
