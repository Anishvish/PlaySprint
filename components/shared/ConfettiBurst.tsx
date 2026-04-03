"use client";

import { motion } from "framer-motion";

const bits = ["✦", "✺", "✸", "✹", "✦", "✧"];

export function ConfettiBurst({ show }: { show: boolean }) {
  if (!show) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((bit, index) => (
        <motion.span
          key={`${bit}-${index}`}
          initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.4, 1, 0.7],
            x: (index - 2.5) * 38,
            y: index % 2 === 0 ? -70 : 70
          }}
          transition={{ duration: 0.85, ease: "easeOut", delay: index * 0.03 }}
          className="absolute left-1/2 top-1/2 text-xl text-sun"
        >
          {bit}
        </motion.span>
      ))}
    </div>
  );
}
