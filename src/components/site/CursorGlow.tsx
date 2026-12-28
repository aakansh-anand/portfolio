"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import * as React from "react";

const SPRING = { stiffness: 80, damping: 20 };

/** A soft light that drifts after the mouse. */
export function CursorGlow() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const slowX = useSpring(x, SPRING);
  const slowY = useSpring(y, SPRING);

  React.useEffect(() => {
    const query = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!query.matches) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 size-[500px] rounded-full bg-[radial-gradient(circle,var(--color-sky-500),transparent_65%)] opacity-10"
      style={{ x: slowX, y: slowY }}
    />
  );
}
