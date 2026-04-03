"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { games } from "@/data/games";
import { useSound } from "@/hooks/useSound";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isGamePage = pathname.startsWith("/games/");
  const { enabled, toggle, play } = useSound();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_32%),linear-gradient(225deg,rgba(255,255,255,0.03),transparent_28%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06101d]/72 backdrop-blur-2xl">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            onClick={() => play("click")}
          >
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden max-w-[60vw] items-center gap-2 overflow-auto lg:flex">
              {games.slice(0, 6).map((game) => {
                const active = pathname === game.href;
                return (
                  <Link
                    key={game.id}
                    href={game.href}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                      active
                        ? "border-white/20 bg-white/[0.16] text-white"
                        : "border-transparent text-white/72 hover:border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {game.emoji} {game.name}
                  </Link>
                );
              })}
            </nav>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                play("click");
                toggle();
              }}
              className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/15"
            >
              Sound {enabled ? "On" : "Off"}
            </motion.button>
          </div>
        </div>

        {!isGamePage ? (
          <div className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:hidden">
            {games.slice(0, 8).map((game) => (
              <Link
                key={game.id}
                href={game.href}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white/78"
              >
                {game.emoji} {game.name}
              </Link>
            ))}
          </div>
        ) : null}
      </header>

      <main
        className={`mx-auto w-full px-3 py-4 sm:px-5 sm:py-6 lg:px-8 ${
          isGamePage ? "max-w-[1800px]" : "max-w-[1600px]"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
