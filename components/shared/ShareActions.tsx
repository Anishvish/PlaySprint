"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ShareActions({
  text,
  className = ""
}: {
  text: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "PlaySprint Challenge",
          text
        });
        return;
      } catch {
        return;
      }
    }

    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={handleCopy}
        className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-mist"
      >
        {copied ? "Copied" : "Copy Score"}
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={handleShare}
        className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/14"
      >
        Share on WhatsApp
      </motion.button>
    </div>
  );
}
