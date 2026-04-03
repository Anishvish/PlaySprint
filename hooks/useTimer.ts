"use client";

import { useEffect, useState } from "react";

export function useTimer(active: boolean, initial = 0) {
  const [seconds, setSeconds] = useState(initial);

  useEffect(() => {
    if (!active) {
      return;
    }

    const interval = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [active]);

  const reset = (next = 0) => setSeconds(next);

  return { seconds, reset };
}
