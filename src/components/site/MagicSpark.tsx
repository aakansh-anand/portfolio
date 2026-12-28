"use client";

import { motion, useReducedMotion } from "motion/react";

const STAR = "M0-6C.8-1.8 1.8-.8 6 0 1.8.8.8 1.8 0 6-.8 1.8-1.8.8-6 0-1.8-.8-.8-1.8 0-6Z";
const STARS = [
  { x: 50, y: 12, scale: 1.2, delay: 0 },
  { x: 62, y: 26, scale: 0.7, delay: 0.5 },
  { x: 66, y: 7, scale: 0.55, delay: 1 },
];

/** A wand's trail, ending in sparkles. */
export function MagicSpark() {
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden
      viewBox="0 0 74 34"
      fill="none"
      className="ml-2 inline-block h-[1.3em] w-auto align-middle text-sky-500"
    >
      <motion.path
        d="M2 28C12 10 24 34 30 22S30 8 42 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: reduce ? 1 : [0, 1, 1] }}
        transition={{ duration: 3, times: [0, 0.5, 1], repeat: reduce ? 0 : Infinity }}
      />
      {STARS.map((star) => (
        <g key={star.x} transform={`translate(${star.x} ${star.y}) scale(${star.scale})`}>
          <motion.path
            d={STAR}
            fill="currentColor"
            animate={reduce ? undefined : { scale: [0.3, 1.2, 0.3], rotate: [0, 90, 180] }}
            transition={{ duration: 2, delay: star.delay, repeat: Infinity }}
          />
        </g>
      ))}
    </svg>
  );
}
