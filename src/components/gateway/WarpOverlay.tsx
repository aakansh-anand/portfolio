"use client";

import { motion } from "motion/react";

const WARP_RINGS = 0.3; // rings start moving
const WARP_STREAKS = 0.5; // star streaks begin
const WARP_CORE = 0.9; // central vortex blooms
const WARP_FLASH = 1.5; // white/black flash fills screen
export const WARP_NAVIGATE = 2000; // ms before router.push

const RING_SIZES = [
  40, 100, 180, 280, 400, 540, 700, 900, 1140, 1400, 1700, 2100,
];
const STREAKS = 48;

/** `reverse` pulls rings, streaks and core inward instead of outward. */
export function WarpOverlay({ reverse = false }: { reverse?: boolean }) {
  return (
    <motion.div
      className="fixed inset-0 z-100000 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="absolute inset-0 bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {RING_SIZES.map((size, i) => {
        const near = 0.3 + i * 0.1;
        const far = 2.5 + i * 0.3;
        return (
          <motion.div
            key={size}
            className="absolute shrink-0 rounded-full"
            style={{
              width: size,
              height: size,
              border: `${Math.max(3 - i * 0.2, 0.5)}px solid oklch(from var(--foreground) l c h / ${0.6 - i * 0.04})`,
              boxShadow:
                i < 3
                  ? `0 0 ${20 - i * 5}px oklch(from var(--foreground) l c h / 0.2)`
                  : "none",
            }}
            initial={{ scale: reverse ? far : 0, opacity: 0 }}
            animate={{
              scale: reverse ? [far, near, 0.01, 0] : [0, 0.01, near, far],
              opacity: reverse ? [0, 0.6, 0.8, 0] : [0, 0.8, 0.6, 0],
            }}
            transition={{
              duration: 1.3,
              delay:
                WARP_RINGS +
                (reverse ? RING_SIZES.length - 1 - i : i) * 0.035,
              ease: [0.2, 0.0, 0.8, 1.0],
              times: reverse ? [0, 0.5, 0.9, 1] : [0, 0.1, 0.5, 1],
            }}
          />
        );
      })}

      {/* Rotation sits on a zero-size anchor at the centre, so scaleX on the
          child stays along the spoke. */}
      {Array.from({ length: STREAKS }, (_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 size-0"
          style={{ rotate: `${(i / STREAKS) * 360}deg` }}
        >
          <motion.div
            className="absolute left-0 h-[1.5px] origin-left"
            style={{
              width: 40 + ((i * 37) % 80),
              background: `linear-gradient(${reverse ? 270 : 90}deg, oklch(from var(--foreground) l c h / 0.6), transparent)`,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{
              duration: 0.7,
              delay: WARP_STREAKS + (i % 8) * 0.04,
              ease: "easeOut",
            }}
          />
        </div>
      ))}

      <motion.div
        className="absolute rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(from var(--foreground) l c h / 1) 0%, oklch(from var(--foreground) l c h / 0.2) 50%, transparent 100%)",
        }}
        initial={{
          width: reverse ? 200 : 0,
          height: reverse ? 200 : 0,
          opacity: 0,
        }}
        animate={{
          width: reverse ? [200, 80, 20, 0] : [0, 20, 80, 200],
          height: reverse ? [200, 80, 20, 0] : [0, 20, 80, 200],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 0.9,
          delay: WARP_CORE,
          ease: [0.16, 1, 0.3, 1],
          times: reverse ? [0, 0.4, 0.85, 1] : [0, 0.15, 0.6, 1],
        }}
      />

      <motion.div
        className="absolute inset-0 bg-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0, 0.3, 1] }}
        transition={{
          duration: WARP_FLASH + 0.3,
          ease: "easeIn",
          times: [0, 0.5, 0.75, 0.88, 1],
        }}
      />
    </motion.div>
  );
}
