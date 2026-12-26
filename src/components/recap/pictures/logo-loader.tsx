"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import { useState } from "react";

// The Pocketfolio mark, from the logo loader in aakansh-web-playground.
const NAVY = "M14 13.25H59.5A39.25 39.25 0 0 1 59.5 91.75H48.25";
const GOLD = "M13.25 127.75V72.25A19.75 19.75 0 0 1 33 52.5H59.75";

type Loop = { target: TargetAndTransition; times: number[]; seconds: number };

const styles: { name: string; navy: Loop; gold: Loop }[] = [
  {
    name: "Trace",
    navy: { target: { pathLength: [0, 1, 1, 0] }, times: [0, 0.35, 0.65, 1], seconds: 2.6 },
    gold: { target: { pathLength: [0, 1, 1, 0] }, times: [0, 0.35, 0.65, 1], seconds: 2.6 },
  },
  {
    name: "Yoyo",
    navy: { target: { pathLength: [1, 0.12, 1] }, times: [0, 0.5, 1], seconds: 2 },
    gold: { target: { pathLength: [0.12, 1, 0.12] }, times: [0, 0.5, 1], seconds: 2 },
  },
  {
    name: "Relay",
    navy: {
      target: { pathLength: [0, 1, 1, 0, 0], pathOffset: [0, 0, 0, 1, 1] },
      times: [0, 0.25, 0.5, 0.75, 1],
      seconds: 2.8,
    },
    gold: {
      target: { pathLength: [0, 0, 1, 1, 0], pathOffset: [0, 0, 0, 0, 1] },
      times: [0, 0.25, 0.5, 0.75, 1],
      seconds: 2.8,
    },
  },
];
const speeds = [0.5, 1, 2];

const pill =
  "min-h-11 cursor-pointer rounded-full px-4 font-medium transition-colors hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-white";

/** The Pocketfolio loader, with the speed control it was tuned with. */
export function LogoLoader() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [speed, setSpeed] = useState(1);
  const style = styles[index];

  const stroke = (d: string, color: string, loop: Loop) => (
    <>
      <path d={d} stroke={color} opacity="0.1" />
      {reduced ? (
        <path d={d} stroke={color} />
      ) : (
        <motion.path
          key={`${style.name}-${speed}`}
          d={d}
          stroke={color}
          strokeLinecap="butt"
          animate={loop.target}
          transition={{
            duration: loop.seconds / speed,
            times: loop.times,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      )}
    </>
  );

  return (
    <div className="rounded-3xl bg-[#fbfaf3] text-ink">
      <div className="grid place-items-center px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
        <svg
          viewBox="0 0 112 141"
          fill="none"
          strokeWidth="26.5"
          className="h-56 sm:h-72"
          role="img"
          aria-label="The Pocketfolio logo drawing itself"
        >
          {stroke(NAVY, "#01032B", style.navy)}
          {stroke(GOLD, "#E5A967", style.gold)}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-2 border-ink/10 p-3 sm:p-4">
        <div role="group" aria-label="Loader style" className="flex gap-1">
          {styles.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={pill}>
              {s.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Speed" className="flex gap-1">
          {speeds.map((s) => (
            <button key={s} type="button" aria-pressed={s === speed} onClick={() => setSpeed(s)} className={`${pill} tabular-nums`}>
              {s}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
