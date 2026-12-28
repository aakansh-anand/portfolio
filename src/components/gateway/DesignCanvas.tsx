"use client";

import { motion, useReducedMotion } from "motion/react";
import * as React from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const HANDLES = [
  [20, 30],
  [240, 30],
  [20, 130],
  [240, 130],
];

const CODE_LINES = [
  { x: 0, parts: [28, 52, 14] },
  { x: 16, parts: [40, 24] },
  { x: 32, parts: [18, 66, 30] },
  { x: 32, parts: [54, 20] },
  { x: 16, parts: [22] },
  { x: 0, parts: [12] },
];

export function DesignCanvas() {
  const reduce = useReducedMotion();

  const draw = (delay: number) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { delay, duration: 1.6, ease: EASE },
  });

  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { delay, duration: 0.8 },
  });

  const loop = (duration: number) => ({
    duration,
    repeat: Infinity,
    ease: "easeInOut" as const,
  });

  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden text-foreground"
    >
      {/* Canvas dot grid, faded out behind the headline */}
      <svg className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_75%)]">
        <defs>
          <pattern
            id="canvas-dots"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#canvas-dots)" />
      </svg>

      {/* Selected component frame */}
      <svg
        viewBox="0 0 260 170"
        fill="none"
        className="absolute left-[7%] top-[13%] hidden w-64 md:block"
      >
        <motion.text
          {...fade(1.2)}
          x="20"
          y="20"
          className="fill-sky-500 font-mono text-[10px]"
        >
          &lt;Button /&gt;
        </motion.text>
        <motion.path
          {...draw(0.6)}
          d="M20 30H240V130H20Z"
          className="stroke-sky-500/60"
        />
        <motion.rect
          x="60"
          y="62"
          height="36"
          stroke="currentColor"
          strokeOpacity="0.3"
          fill="currentColor"
          fillOpacity="0.04"
          initial={{ width: 140, rx: 4 }}
          animate={reduce ? undefined : { rx: [4, 18, 18, 4] }}
          transition={loop(8)}
        />
        <path
          d="M95 80H165"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {HANDLES.map(([x, y]) => (
          <motion.rect
            key={`${x}-${y}`}
            {...fade(1.6)}
            x={x - 3}
            y={y - 3}
            width="6"
            height="6"
            className="fill-background stroke-sky-500"
          />
        ))}
        <motion.g {...fade(1.8)}>
          <rect x="105" y="140" width="50" height="16" rx="3" className="fill-sky-500/80" />
          <text x="130" y="151" textAnchor="middle" className="fill-white font-mono text-[9px]">
            220×100
          </text>
        </motion.g>
      </svg>

      <BezierPen />

      {/* Code editor writing the component */}
      <svg
        viewBox="0 0 240 160"
        fill="none"
        className="absolute bottom-[10%] left-[8%] hidden w-60 md:block"
      >
        <rect x="0.5" y="0.5" width="239" height="159" rx="10" stroke="currentColor" strokeOpacity="0.15" />
        <path d="M0 28H240" stroke="currentColor" strokeOpacity="0.15" />
        {[16, 28, 40].map((cx) => (
          <circle key={cx} cx={cx} cy="14" r="3.5" fill="currentColor" opacity="0.2" />
        ))}
        {CODE_LINES.map((line, row) => {
          let x = 20 + line.x;
          return line.parts.map((width, i) => {
            const start = x;
            x += width + 8;
            return (
              <motion.rect
                key={`${row}-${i}`}
                x={start}
                y={42 + row * 18}
                height="5"
                rx="2.5"
                className={i === 0 ? "fill-sky-500/60" : "fill-foreground/20"}
                initial={{ width: reduce ? width : 0 }}
                animate={{ width: reduce ? width : [0, width, width, 0] }}
                transition={{
                  duration: 9,
                  times: [0, 0.12, 0.9, 1],
                  delay: 1 + row * 0.5 + i * 0.15,
                  repeat: Infinity,
                }}
              />
            );
          });
        })}
      </svg>

      {/* Layout grid with shuffling cards */}
      <svg
        viewBox="0 0 240 170"
        fill="none"
        stroke="currentColor"
        className="absolute bottom-[10%] right-[8%] hidden w-60 md:block"
      >
        <motion.path {...draw(1.1)} d="M1 1H239V169H1Z" strokeOpacity="0.2" />
        <motion.path {...draw(1.3)} d="M1 30H239M70 30V169" strokeOpacity="0.2" />
        <path d="M14 16H54M14 48H52M14 64H44M14 80H56" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
        {[84, 162].map((x, i) => (
          <motion.rect
            key={x}
            x={x}
            y="44"
            width="64"
            height="52"
            rx="6"
            strokeOpacity="0.3"
            animate={reduce ? undefined : { x: i === 0 ? [0, 78, 0] : [0, -78, 0] }}
            transition={{ ...loop(6), repeatDelay: 1.5 }}
          />
        ))}
        <rect x="84" y="110" width="142" height="44" rx="6" strokeOpacity="0.3" strokeDasharray="4 4" />
      </svg>

      {/* Multiplayer cursors */}
      {[
        {
          label: "design",
          position: "left-[22%] top-[31%]",
          color: "text-fuchsia-500",
          bg: "bg-fuchsia-500",
          path: { x: [0, 90, 30, 0], y: [0, -30, 50, 0] },
          duration: 11,
        },
        {
          label: "dev",
          position: "right-[22%] bottom-[24%]",
          color: "text-emerald-500",
          bg: "bg-emerald-500",
          path: { x: [0, -80, -20, 0], y: [0, 40, -40, 0] },
          duration: 13,
        },
      ].map((cursor) => (
        <motion.div
          key={cursor.label}
          className={`absolute hidden sm:block ${cursor.position} ${cursor.color}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8, ...(reduce ? {} : cursor.path) }}
          transition={{ ...loop(cursor.duration), opacity: { delay: 1.8, duration: 0.8 } }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L15 6.5L8.5 8.5L6.5 15Z" />
          </svg>
          <span className={`ml-3 rounded-full px-2 py-0.5 font-mono text-[10px] text-white ${cursor.bg}`}>
            {cursor.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

type Point = { x: number; y: number };

const START = { x: 20, y: 140 };
const ANCHOR = { x: 140, y: 91 };
const END = { x: 260, y: 40 };

/** Where a handle sits between the two ends, as a CSS easing pair. */
const easing = ({ x, y }: Point) =>
  [(x - START.x) / (END.x - START.x), (START.y - y) / (START.y - END.y)]
    .map((n) => Number(n.toFixed(2)))
    .join(", ");

/** A pen-tool curve, shaped by dragging either end of its handle line. */
function BezierPen() {
  const reduce = useReducedMotion();
  const [inHandle, setInHandle] = React.useState<Point>({ x: 98, y: 71 });
  // The two handles stay in line through the anchor.
  const mirror = (p: Point) => ({ x: 2 * ANCHOR.x - p.x, y: 2 * ANCHOR.y - p.y });
  const outHandle = mirror(inHandle);

  const d = `M${START.x} ${START.y}C${START.x + 30} ${START.y - 60} ${inHandle.x} ${inHandle.y} ${ANCHOR.x} ${ANCHOR.y}C${outHandle.x} ${outHandle.y} ${END.x - 25} ${END.y + 50} ${END.x} ${END.y}`;

  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      className="absolute right-[7%] top-[17%] hidden w-72 overflow-visible md:block"
    >
      <motion.path
        d={d}
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.9, duration: 1.6, ease: EASE }}
      />
      <path
        d={`M${inHandle.x} ${inHandle.y}L${outHandle.x} ${outHandle.y}`}
        className="stroke-sky-500/50"
      />
      <rect x={START.x - 4} y={START.y - 4} width="8" height="8" className="fill-background stroke-sky-500" />
      <rect x={ANCHOR.x - 4} y={ANCHOR.y - 4} width="8" height="8" className="fill-sky-500" />
      <rect x={END.x - 4} y={END.y - 4} width="8" height="8" className="fill-background stroke-sky-500" />
      <Handle at={inHandle} onMove={setInHandle} />
      <Handle at={outHandle} onMove={(to) => setInHandle(mirror(to))} />
      <text x="20" y="168" className="fill-muted-foreground/60 font-mono text-[9px]">
        cubic-bezier({easing(inHandle)}, {easing(outHandle)})
      </text>
    </svg>
  );
}

function Handle({ at, onMove }: { at: Point; onMove: (to: Point) => void }) {
  const drag = (e: React.PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const matrix = e.currentTarget.ownerSVGElement?.getScreenCTM();
    if (!matrix) return;
    // Keep the handle inside the window, so it can always be grabbed again.
    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);
    const to = new DOMPoint(
      clamp(e.clientX, 8, window.innerWidth - 8),
      clamp(e.clientY, 8, window.innerHeight - 8),
    ).matrixTransform(matrix.inverse());
    // CSS only allows easing x values from 0 to 1.
    onMove({ x: clamp(to.x, START.x, END.x), y: to.y });
  };

  return (
    <g
      className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing [&:hover>:last-child]:scale-150"
      onPointerDown={(e) => {
        e.preventDefault(); // no text selection while dragging
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={drag}
    >
      <circle cx={at.x} cy={at.y} r="11" fill="transparent" />
      <circle cx={at.x} cy={at.y} r="3.5" className="fill-background stroke-sky-500 origin-center transition-transform [transform-box:fill-box]" />
    </g>
  );
}
