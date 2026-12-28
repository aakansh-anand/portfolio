"use client";

import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import * as React from "react";
import { flushSync } from "react-dom";

export function useThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  const toggleTheme = async () => {
    const isDark = resolvedTheme === "dark";
    const nextTheme = isDark ? "light" : "dark";

    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    document.documentElement.classList.add("switching-theme");

    // Give browser a moment to prepare
    await new Promise((resolve) => requestAnimationFrame(resolve));

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    try {
      await transition.finished;
    } finally {
      document.documentElement.classList.remove("switching-theme");
    }
  };

  return { resolvedTheme, toggleTheme };
}

export function ModeToggle() {
  const { resolvedTheme, toggleTheme } = useThemeToggle();
  const [mounted, setMounted] = React.useState(false);
  const [spins, setSpins] = React.useState(0);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative size-10 rounded-full border border-border bg-background/50 backdrop-blur-md" />
    );
  }

  return (
    <motion.button
      onClick={() => {
        setSpins((n) => n + 1);
        toggleTheme();
      }}
      style={{ viewTransitionName: "mode-toggle" } as React.CSSProperties}
      className="relative flex size-10 items-center justify-center rounded-full border border-border bg-background/80 shadow-sm backdrop-blur-md transition-colors hover:bg-accent"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        className="flex"
        initial={false}
        animate={{ rotate: spins * 360 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {resolvedTheme === "dark" ? (
          <RiMoonLine className="size-5 text-foreground" />
        ) : (
          <RiSunLine className="size-5 text-foreground" />
        )}
      </motion.span>
    </motion.button>
  );
}
