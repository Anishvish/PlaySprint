"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { readStorage, setSoundEnabled } from "@/lib/storage";

type Tone = "click" | "win" | "lose";

const toneMap: Record<Tone, { freq: number; duration: number; type: OscillatorType }> = {
  click: { freq: 520, duration: 0.04, type: "square" },
  win: { freq: 740, duration: 0.14, type: "triangle" },
  lose: { freq: 180, duration: 0.16, type: "sawtooth" }
};

export function useSound() {
  const [enabled, setEnabled] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    setEnabled(readStorage().sound_enabled);
  }, []);

  const play = useCallback(
    (tone: Tone) => {
      if (!enabled || typeof window === "undefined") {
        return;
      }

      const AudioContextClass = window.AudioContext;
      if (!AudioContextClass) {
        return;
      }

      const context = contextRef.current ?? new AudioContextClass();
      contextRef.current = context;
      const config = toneMap[tone];
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = config.type;
      oscillator.frequency.value = config.freq;
      gain.gain.value = 0.05;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + config.duration);
    },
    [enabled]
  );

  const toggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
  }, [enabled]);

  return { enabled, play, toggle };
}
