"use client";

import { RiHomeLine } from "@remixicon/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { WARP_NAVIGATE, WarpOverlay } from "@/components/gateway/WarpOverlay";
import { ModeToggle } from "@/components/mode-toggle";
import { CursorGlow } from "@/components/site/CursorGlow";
import { Surprise } from "@/components/site/Surprise";

const NAV = [
  { label: "Home", href: "/home" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const immersive = pathname === "/work";
  const [isReverting, setIsReverting] = React.useState(false);

  const handleRevert = () => {
    setIsReverting(true);
    setTimeout(() => router.push("/"), WARP_NAVIGATE);
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <AnimatePresence>
        {isReverting && <WarpOverlay reverse />}
      </AnimatePresence>
      <CursorGlow />
      <Surprise />

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[24px_24px] text-foreground/10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
      />

      <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/50">
        <div className="mx-auto flex h-18 w-full max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
          <button
            onClick={handleRevert}
            aria-label="Gateway"
            className="flex items-center gap-2 rounded-full px-2 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <RiHomeLine className="size-4" />
            <span className="hidden sm:inline">Gateway</span>
          </button>

          <nav>
            <ul className="flex items-center text-[10px] font-bold uppercase tracking-widest">
              {NAV.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-2.5 py-2 sm:px-4 transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ModeToggle />
        </div>
      </header>

      <main
        className={
          immersive
            ? "relative z-10 w-full flex-1"
            : "relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 sm:py-24"
        }
      >
        {children}
      </main>

      <footer
        hidden={immersive}
        className="relative z-10 mx-auto w-full max-w-5xl text-right px-4 py-8 sm:px-6 text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground/50">
        Aakansh.Anand
      </footer>
    </div>
  );
}
