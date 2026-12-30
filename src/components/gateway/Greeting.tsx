"use client";

import { motion } from "motion/react";

export const GREETING_DURATION = 2800; // ms before leaving for home

const EASE = [0.16, 1, 0.3, 1] as const;

/** What you land on after diving through the portal. Click to skip. */
export function Greeting({ onSkip }: { onSkip: () => void }) {
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <motion.button
      type="button"
      autoFocus
      onClick={onSkip}
      className="fixed inset-0 z-100001 flex flex-col items-center justify-center gap-4 bg-background px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {[
        { text: `${hello}.`, className: "font-serif text-6xl sm:text-8xl" },
        { text: "Welcome in. Make yourself at home.", className: "text-lg text-muted-foreground sm:text-2xl" },
      ].map((line, i) => (
        <motion.span
          key={line.text}
          className={line.className}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 0, -12] }}
          transition={{
            duration: GREETING_DURATION / 1000 - 0.4 - i * 0.5,
            delay: 0.4 + i * 0.5,
            times: [0, 0.3, 0.8, 1],
            ease: EASE,
          }}
        >
          {line.text}
        </motion.span>
      ))}
    </motion.button>
  );
}
