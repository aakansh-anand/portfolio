"use client";

import { motion } from "motion/react";
import type { Screen } from "@/data/work";

/*
 * Animated sketches of how each product behaves. They are drawings, not
 * screenshots, so no client data or interface is reproduced.
 */

const appear = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.2 + i * 0.12 },
});

const draw = (i: number) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { delay: 0.3 + i * 0.2, duration: 0.8 },
});

const loop = { duration: 3, repeat: Infinity, repeatDelay: 0.8 };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const SCREENS: Record<Screen, React.ReactNode> = {
  list: (
    <>
      {range(4).map((i) => (
        <motion.g key={i} {...appear(i)}>
          <rect x="20" y={40 + i * 46} width="360" height="36" rx="8" className="fill-foreground/5" />
          <circle cx="42" cy={58 + i * 46} r="9" className="fill-foreground/20" />
          <rect x="62" y={50 + i * 46} width={150 - i * 18} height="6" rx="3" className="fill-foreground/50" />
          <rect x="62" y={61 + i * 46} width={90 + i * 12} height="4" rx="2" className="fill-foreground/20" />
          <rect x="316" y={51 + i * 46} width="50" height="14" rx="7" className="fill-sky-500/40" />
        </motion.g>
      ))}
      <motion.rect
        x="20"
        width="360"
        height="36"
        rx="8"
        className="fill-none stroke-sky-500"
        animate={{ y: [40, 86, 132, 178, 40] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </>
  ),
  calendar: (
    <>
      {range(28).map((i) => (
        <motion.rect
          key={i}
          {...appear(i / 8)}
          x={20 + (i % 7) * 52}
          y={42 + Math.floor(i / 7) * 46}
          width="46"
          height="40"
          rx="6"
          className="fill-foreground/8"
        />
      ))}
      {[9, 10, 11].map((cell, i) => (
        <motion.rect
          key={cell}
          x={20 + (cell % 7) * 52}
          y={42 + Math.floor(cell / 7) * 46}
          width="46"
          height="40"
          rx="6"
          className="fill-sky-500"
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ ...loop, delay: 0.8 + i * 0.3 }}
        />
      ))}
    </>
  ),
  bracket: (
    <>
      {[45, 95, 145, 195].map((y, i) => (
        <motion.rect key={y} {...appear(i)} x="20" y={y} width="80" height="30" rx="6" className="fill-foreground/10" />
      ))}
      {["M100 60H130V85H160", "M100 110H130V85", "M100 160H130V185H160", "M100 210H130V185", "M240 85H270V135H300", "M240 185H270V135"].map((d, i) => (
        <motion.path key={d} d={d} {...draw(i)} className="fill-none stroke-sky-500" strokeWidth="2" />
      ))}
      {[[160, 70], [160, 170], [300, 120]].map(([x, y], i) => (
        <motion.rect key={`${x}-${y}`} {...appear(4 + i * 3)} x={x} y={y} width="80" height="30" rx="6" className={i === 2 ? "fill-sky-500" : "fill-foreground/20"} />
      ))}
    </>
  ),
  chart: (
    <>
      {[60, 95, 75, 130, 110, 160, 145].map((h, i) => (
        <motion.rect
          key={i}
          x={32 + i * 50}
          width="30"
          rx="5"
          className="fill-foreground/15"
          initial={{ height: 0, y: 220 }}
          animate={{ height: h, y: 220 - h }}
          transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 120 }}
        />
      ))}
      <motion.path d="M47 150L97 115L147 135L197 80L247 100L297 50L347 62" {...draw(3)} className="fill-none stroke-sky-500" strokeWidth="3" />
      <path d="M20 221H380" className="stroke-foreground/20" />
    </>
  ),
  form: (
    <>
      {range(3).map((i) => (
        <motion.g key={i} {...appear(i)}>
          <rect x="80" y={46 + i * 46} width="240" height="34" rx="8" className="fill-none stroke-foreground/20" />
          <motion.rect
            x="94"
            y={60 + i * 46}
            height="6"
            rx="3"
            className="fill-foreground/50"
            animate={{ width: [0, 130 - i * 25, 130 - i * 25, 0] }}
            transition={{ duration: 4, times: [0, 0.2, 0.9, 1], delay: 0.6 + i * 0.5, repeat: Infinity }}
          />
        </motion.g>
      ))}
      <motion.rect x="80" y="192" width="240" height="34" rx="17" className="fill-sky-500" animate={{ opacity: [0.35, 0.35, 1, 0.35] }} transition={loop} />
    </>
  ),
  transfer: (
    <>
      {[70, 330].map((x, i) => (
        <motion.g key={x} {...appear(i)}>
          <circle cx={x} cy="135" r="36" className="fill-foreground/10" />
          <circle cx={x} cy="125" r="11" className="fill-foreground/40" />
          <path d={`M${x - 18} 155a18 14 0 0 1 36 0Z`} className="fill-foreground/40" />
        </motion.g>
      ))}
      <motion.path d="M110 135Q200 60 290 135" {...draw(1)} className="fill-none stroke-foreground/30" strokeDasharray="4 6" />
      <motion.circle
        r="13"
        className="fill-sky-500"
        initial={{ cx: 110, cy: 135, opacity: 0 }}
        animate={{ cx: [110, 200, 290], cy: [135, 97, 135], opacity: [0, 1, 0] }}
        transition={loop}
      />
    </>
  ),
  code: (
    <>
      {range(49)
        .filter((i) => (i * 7) % 3 !== 1)
        .map((i) => (
          <motion.rect key={i} {...appear(i / 12)} x={46 + (i % 7) * 22} y={60 + Math.floor(i / 7) * 22} width="18" height="18" rx="3" className="fill-foreground/60" />
        ))}
      {range(3).map((i) => (
        <motion.g key={i} {...appear(i * 6)}>
          <circle cx="252" cy={90 + i * 50} r="10" className="fill-sky-500" />
          <rect x="274" y={87 + i * 50} width="80" height="6" rx="3" className="fill-foreground/30" />
        </motion.g>
      ))}
    </>
  ),
  globe: (
    <>
      <circle cx="200" cy="135" r="90" className="fill-none stroke-foreground/30" />
      {range(4).map((i) => (
        <motion.ellipse
          key={i}
          cx="200"
          cy="135"
          ry="90"
          className="fill-none stroke-sky-500/70"
          initial={{ rx: 0 }}
          animate={{ rx: [0, 90, 0] }}
          transition={{ duration: 4, delay: i, repeat: Infinity }}
        />
      ))}
      {[-55, 0, 55].map((dy) => (
        <ellipse key={dy} cx="200" cy={135 + dy} rx={Math.sqrt(8100 - dy * dy)} ry="10" className="fill-none stroke-foreground/20" />
      ))}
    </>
  ),
  report: (
    <>
      {[2, 1, 0].map((i) => (
        <motion.rect
          key={i}
          x="135"
          y="40"
          width="130"
          height="190"
          rx="6"
          className="fill-background stroke-foreground/25"
          initial={{ x: 135, rotate: 0 }}
          animate={{ x: 135 + i * 55 - 30, rotate: i * 5 - 5 }}
          transition={{ delay: 0.8, type: "spring" }}
        />
      ))}
      <rect x="120" y="58" width="70" height="9" rx="3" className="fill-foreground/60" />
      {range(8).map((i) => (
        <motion.rect key={i} {...appear(3 + i)} x="120" y={80 + i * 16} width={i % 3 === 2 ? 60 : 100} height="5" rx="2" className="fill-foreground/25" />
      ))}
    </>
  ),
  route: (
    <>
      <motion.path d="M50 200C90 40 160 240 210 130S320 60 350 90" {...draw(0)} className="fill-none stroke-sky-500" strokeWidth="2.5" />
      {[[50, 200], [125, 136], [210, 130], [350, 90]].map(([x, y], i) => (
        <motion.g key={x} {...appear(i * 3)}>
          <circle cx={x} cy={y} r="11" className="fill-background stroke-sky-500" strokeWidth="2" />
          <rect x={x - 26} y={y + 18} width="52" height="14" rx="4" className="fill-foreground/15" />
        </motion.g>
      ))}
    </>
  ),
  gateway: (
    <>
      {range(5).map((i) => (
        <motion.circle
          key={i}
          cx="200"
          cy="135"
          className="fill-none stroke-foreground/50"
          initial={{ r: 0, opacity: 0 }}
          animate={{ r: [0, 110], opacity: [1, 0] }}
          transition={{ duration: 2.5, delay: i * 0.5, repeat: Infinity }}
        />
      ))}
      <rect x="160" y="122" width="80" height="26" rx="13" className="fill-sky-500" />
    </>
  ),
  orbit: (
    <>
      <circle cx="200" cy="135" r="14" className="fill-foreground/60" />
      {[50, 85, 120].map((rx, i) => (
        <g key={rx}>
          <ellipse cx="200" cy="135" rx={rx} ry={rx * 0.7} className="fill-none stroke-foreground/20" strokeDasharray="2 5" />
          <motion.circle
            r={6 + i * 2}
            className="fill-sky-500"
            initial={{ cx: 200 + rx, cy: 135 }}
            animate={{
              cx: range(13).map((t) => 200 + Math.cos((t / 12) * Math.PI * 2) * rx),
              cy: range(13).map((t) => 135 + Math.sin((t / 12) * Math.PI * 2) * rx * 0.7),
            }}
            transition={{ duration: 6 + i * 3, ease: "linear", repeat: Infinity }}
          />
        </g>
      ))}
    </>
  ),
};

export function AppScreen({ screen }: { screen: Screen }) {
  return (
    <svg
      viewBox="0 0 400 250"
      aria-hidden
      className="mx-auto max-h-[38vh] w-full max-w-lg rounded-2xl border border-border bg-background/80"
    >
      <path d="M0 24H400" className="stroke-foreground/10" />
      {[16, 28, 40].map((cx) => (
        <circle key={cx} cx={cx} cy="12" r="3.5" className="fill-foreground/20" />
      ))}
      {SCREENS[screen]}
    </svg>
  );
}
