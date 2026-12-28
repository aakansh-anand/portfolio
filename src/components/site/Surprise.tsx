"use client";

import { motion, useReducedMotion } from "motion/react";
import { Popover } from "radix-ui";
import * as React from "react";
import { useThemeToggle } from "@/components/mode-toggle";

const STAR = "M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z";
const SPARKS = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

/** A secret: a stray speck of light that wakes up when you come close. */
export function Surprise() {
  const [open, setOpen] = React.useState(false);
  const [near, setNear] = React.useState(false);
  const reduce = useReducedMotion();
  const { toggleTheme } = useThemeToggle();
  const awake = near || open;

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <motion.button
          aria-label="Surprise"
          className="fixed bottom-20 right-6 z-40 flex size-11 items-center justify-center rounded-full text-sky-500 sm:bottom-16 sm:right-12"
          animate={reduce || awake ? { x: 0, y: 0 } : { x: [0, -14, 6, 0], y: [0, -20, -8, 0] }}
          transition={{ duration: 9, repeat: awake || reduce ? 0 : Infinity, ease: "easeInOut" }}
          onPointerEnter={() => setNear(true)}
          onPointerLeave={() => setNear(false)}
          onFocus={() => setNear(true)}
          onBlur={() => setNear(false)}
        >
          <motion.svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 [filter:drop-shadow(0_0_6px_currentColor)]"
            animate={
              awake
                ? { scale: 1.5, rotate: 180, opacity: 1 }
                : { scale: [0.3, 0.55, 0.3], rotate: 0, opacity: [0.4, 1, 0.4] }
            }
            transition={awake ? { type: "spring", stiffness: 200 } : { duration: 2.4, repeat: Infinity }}
          >
            <path d={STAR} />
          </motion.svg>
          {open &&
            !reduce &&
            SPARKS.map((angle) => (
              <motion.span
                key={angle}
                aria-hidden
                className="absolute size-1.5 rounded-full bg-current"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos(angle) * 40, y: Math.sin(angle) * 40, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            ))}
        </motion.button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="top"
          align="end"
          sideOffset={12}
          aria-label="Surprise"
          className="z-50 w-64 origin-(--radix-popover-content-transform-origin) rounded-2xl border border-border bg-background p-5 text-center shadow-xl animate-in fade-in zoom-in-95"
        >
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-sky-500">
            You found it
          </p>
          <p className="mb-4 font-serif text-2xl leading-tight text-balance">
            Did you try to change the theme?
          </p>
          <button
            onClick={() => {
              setOpen(false);
              toggleTheme();
            }}
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background"
          >
            Change it now
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
