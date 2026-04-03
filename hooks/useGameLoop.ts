"use client";

import { useEffect, useRef } from "react";

export function useGameLoop(
  callback: (delta: number, elapsed: number) => void,
  active = true
) {
  const frameRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const callbackRef = useRef(callback);

  callbackRef.current = callback;

  useEffect(() => {
    if (!active) {
      return;
    }

    const loop = (time: number) => {
      if (lastRef.current === null) {
        lastRef.current = time;
      }

      const delta = time - lastRef.current;
      lastRef.current = time;
      elapsedRef.current += delta;
      callbackRef.current(delta, elapsedRef.current);
      frameRef.current = window.requestAnimationFrame(loop);
    };

    frameRef.current = window.requestAnimationFrame(loop);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
      lastRef.current = null;
      elapsedRef.current = 0;
    };
  }, [active]);
}
