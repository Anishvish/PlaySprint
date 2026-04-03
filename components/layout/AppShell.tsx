"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { games } from "@/data/games";
import { useSound } from "@/hooks/useSound";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { enabled, toggle, play } = useSound();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-[length:44px_44px]" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => play("click")}
          >
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden gap-2 md:flex">
              {games.slice(0, 4).map((game) => {
                const active = pathname === game.href;
                return (
                  <Link
                    key={game.id}
                    href={game.href}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      active
                        ? "bg-white/[0.16] text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {game.emoji} {game.name}
                  </Link>
                );
              })}
            </nav>
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                play("click");
                toggle();
              }}
              className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/80 transition hover:bg-white/12"
            >
              Sound {enabled ? "On" : "Off"}
            </motion.button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
