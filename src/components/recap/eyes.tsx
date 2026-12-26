"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef } from "react";

const INK = "#12192a";
const spring = { stiffness: 140, damping: 18, mass: 0.6 };

type Look = { x: MotionValue<number>; y: MotionValue<number> };

function Pupil({ cx, cy, reachX, reachY, look }: {
  cx: number; cy: number; reachX: number; reachY: number; look: Look;
}) {
  const x = useSpring(useTransform(look.x, (v) => v * reachX), spring);
  const y = useSpring(useTransform(look.y, (v) => v * reachY), spring);
  return (
    <motion.g style={{ x, y }}>
      <circle cx={cx} cy={cy} r={44} fill={INK} />
      <circle cx={cx - 15} cy={cy - 16} r={12} fill="#fff" />
    </motion.g>
  );
}

/** The year, with its two round digits looking at the pointer. Tap to blink. */
export function Eyes() {
  const box = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0.35);
  const y = useMotionValue(0.45);
  const lid = useMotionValue(0);
  const zeroLid = useTransform(lid, (v) => -330 + v * 330);

  useEffect(() => {
    if (reduced) return;
    let lastMove = 0;
    const follow = (event: PointerEvent) => {
      const rect = box.current?.getBoundingClientRect();
      if (!rect) return;
      lastMove = Date.now();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const length = Math.max(Math.hypot(dx, dy), 1);
      const pull = Math.min(length / (rect.width / 3), 1);
      x.set((dx / length) * pull);
      y.set((dy / length) * pull);
    };
    const wander = setInterval(() => {
      if (Date.now() - lastMove < 4000) return;
      x.set(Math.random() * 1.6 - 0.8);
      y.set(Math.random() * 1.4 - 0.5);
    }, 1900);
    const blink = setInterval(() => close(lid), 5200);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      clearInterval(wander);
      clearInterval(blink);
      window.removeEventListener("pointermove", follow);
    };
  }, [reduced, x, y, lid]);

  return (
    <button
      ref={box}
      type="button"
      onClick={() => close(lid)}
      aria-label="2026. Press to make the digits blink."
      className="block w-full cursor-pointer rounded-3xl"
    >
      <svg viewBox="0 0 1130 400" className="block w-full" aria-hidden="true">
        <defs>
          <clipPath id="eye-zero"><ellipse cx="400" cy="200" rx="92" ry="142" /></clipPath>
          <clipPath id="eye-six"><circle cx="955" cy="246" r="92" /></clipPath>
        </defs>
        <g fill="none" stroke={INK} strokeWidth="58" strokeLinecap="round" strokeLinejoin="round">
          <path d="M45 134 A85 85 0 1 1 190 194 L45 345 H225" />
          <path d="M600 134 A85 85 0 1 1 745 194 L600 345 H780" />
          <path d="M990 50 C905 85 855 160 855 246" />
        </g>
        <ellipse cx="400" cy="200" rx="106" ry="156" fill="#fff" stroke={INK} strokeWidth="44" />
        <circle cx="955" cy="246" r="106" fill="#fff" stroke={INK} strokeWidth="44" />
        <g clipPath="url(#eye-zero)">
          <Pupil cx={400} cy={200} reachX={42} reachY={88} look={{ x, y }} />
          <motion.rect x="290" y="40" width="220" height="330" fill={INK} style={{ y: zeroLid }} />
        </g>
        <g clipPath="url(#eye-six)">
          <Pupil cx={955} cy={246} reachX={42} reachY={42} look={{ x, y }} />
          <motion.rect x="845" y="40" width="220" height="330" fill={INK} style={{ y: zeroLid }} />
        </g>
      </svg>
    </button>
  );
}

function close(lid: MotionValue<number>) {
  animate(lid, [0, 1, 0], { duration: 0.32, times: [0, 0.45, 1], ease: "easeInOut" });
}
