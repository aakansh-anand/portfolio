"use client";

import {
  type RemixiconComponentType,
  RiBitCoinLine,
  RiExchangeDollarLine,
  RiFootballLine,
  RiGovernmentLine,
  RiPaletteLine,
  RiPlaneLine,
  RiSafe2Line,
  RiTaskLine,
  RiWallet3Line,
} from "@remixicon/react";
import {
  motion,
  type MotionValue,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Link from "next/link";
import * as React from "react";
import { WorldDive } from "@/components/work/WorldDive";
import { experiments } from "@/data/recap/year";
import { type World, worlds } from "@/data/work";

// Radius of each orbit as a share of the space available, and its speed.
const ORBITS = [
  { reach: 0.4, speed: 0.09 },
  { reach: 0.68, speed: -0.06 },
  { reach: 0.97, speed: 0.04 },
];

const STARS = Array.from({ length: 70 }, (_, i) => ({
  left: (i * 61.8) % 100,
  top: (i * 37.3) % 100,
  size: 1 + (i % 3) * 0.5,
  duration: 2 + (i % 5),
}));

type Point = { x: number; y: number };

/** What each world is about, drawn on its globe. */
const ICONS: Record<string, RemixiconComponentType> = {
  asenion: RiGovernmentLine,
  portfolio: RiPaletteLine,
  pocketfolio: RiWallet3Line,
  sportsotg: RiFootballLine,
  setupfx: RiExchangeDollarLine,
  doapp: RiTaskLine,
  kosh: RiSafe2Line,
  zentoera: RiBitCoinLine,
  makeeasybooking: RiPlaneLine,
};

export function Universe() {
  const stage = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const [open, setOpen] = React.useState<{ id: string; from: Point } | null>(null);
  const paused = React.useRef(false);
  const time = useMotionValue(0);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // A shared link such as /work#kosh opens straight into that world.
  React.useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!worlds.some((world) => world.id === id)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen({ id, from: { x: window.innerWidth / 2, y: window.innerHeight / 2 } });
  }, []);

  useAnimationFrame((_, delta) => {
    if (!paused.current && !open && !reduce) time.set(time.get() + delta / 1000);
  });

  const show = (id: string, from: Point) => {
    paused.current = false;
    setOpen({ id, from });
    window.history.replaceState(null, "", `#${id}`);
  };
  const close = () => {
    setOpen(null);
    window.history.replaceState(null, "", window.location.pathname);
  };

  // Leave room for the planet and its label at the edges.
  const rx = Math.max(size.width / 2 - 56, 0);
  const ry = Math.max(size.height / 2 - 110, 0);
  // Orbits collide on a phone, so worlds hold a zigzag there instead.
  const narrow = size.width < 640;
  const gap = (size.height - 230) / (worlds.length - 1);

  return (
    <div
      ref={stage}
      className="relative h-[calc(100svh-4.5rem)] min-h-[34rem] w-full overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0">
        {STARS.map((star, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-foreground"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: star.duration, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 top-6 z-10 px-4 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl">
          My{" "}
          <span className="bg-linear-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
            universe
          </span>{" "}
          of work
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a world to fly into it.
        </p>
      </div>

      <motion.div
        className="absolute inset-0"
        animate={{ scale: open ? 1.6 : 1, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
      >
        <svg aria-hidden className="absolute inset-0 size-full" fill="none">
          {!narrow && ORBITS.map((orbit, i) => (
            <motion.ellipse
              key={i}
              cx="50%"
              cy="50%"
              rx={rx * orbit.reach}
              ry={ry * orbit.reach}
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeDasharray="2 6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 * i, duration: 1 }}
            />
          ))}
        </svg>

        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-sky-500),transparent_70%)]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <span className="relative font-serif text-2xl">Aakansh</span>
        </div>

        {size.width > 0 &&
          worlds.map((world, i) => {
            const peers = worlds.filter((w) => w.orbit === world.orbit);
            return (
              <Planet
                key={world.id}
                world={world}
                order={i}
                time={time}
                angle={
                  (peers.indexOf(world) / peers.length) * Math.PI * 2 +
                  world.orbit * 0.9
                }
                speed={ORBITS[world.orbit].speed}
                rx={rx * ORBITS[world.orbit].reach}
                ry={ry * ORBITS[world.orbit].reach}
                scale={narrow ? 0.65 : 1}
                pinned={
                  narrow
                    ? {
                        x: (i % 2 ? 1 : -1) * size.width * 0.24,
                        y: 130 + i * gap - size.height / 2,
                      }
                    : undefined
                }
                onHold={(held) => (paused.current = held)}
                onOpen={(from) => show(world.id, from)}
              />
            );
          })}
      </motion.div>

      <div className="absolute inset-x-0 bottom-4 z-10 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 px-2 text-[11px] sm:gap-x-5 sm:px-4 sm:text-xs text-muted-foreground">
        <Link
          href="/2026"
          className="rounded-full bg-foreground px-3 py-2 font-bold text-background sm:px-5 sm:py-2.5"
        >
          2026 recap
        </Link>
        {experiments
          .filter((e) => e.name !== "Portfolio gateway")
          .map((experiment) => (
            <a
              key={experiment.name}
              href={experiment.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-background px-2.5 py-1.5 font-bold sm:px-4 sm:py-2 hover:bg-accent hover:text-foreground"
            >
              {experiment.name} ↗
            </a>
          ))}
      </div>

      <WorldDive
        world={worlds.find((world) => world.id === open?.id)}
        from={open?.from}
        onClose={close}
        onTravel={(id) => show(id, { x: window.innerWidth / 2, y: window.innerHeight / 2 })}
      />
    </div>
  );
}

function Planet({
  world,
  order,
  time,
  angle,
  speed,
  rx,
  ry,
  scale,
  pinned,
  onHold,
  onOpen,
}: {
  world: World;
  order: number;
  time: MotionValue<number>;
  angle: number;
  speed: number;
  rx: number;
  ry: number;
  scale: number;
  pinned?: Point;
  onHold: (held: boolean) => void;
  onOpen: (from: Point) => void;
}) {
  const x = useTransform(time, (t) => Math.cos(angle + t * speed) * rx);
  const y = useTransform(time, (t) => Math.sin(angle + t * speed) * ry);
  const diameter = world.size * scale;
  const Icon = ICONS[world.id];

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 size-0 hover:z-10 focus-within:z-10"
      style={pinned ?? { x, y }}
    >
      <motion.button
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          onOpen({ x: box.left + box.width / 2, y: box.top + diameter / 2 });
        }}
        onPointerEnter={() => onHold(true)}
        onPointerLeave={() => onHold(false)}
        onFocus={() => onHold(true)}
        onBlur={() => onHold(false)}
        className="group absolute flex w-28 -translate-x-1/2 flex-col items-center gap-1.5 outline-none"
        style={{ top: -diameter / 2 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", delay: 0.3 + order * 0.08 }}
      >
        <span
          className="flex items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-ring"
          style={{
            width: diameter,
            height: diameter,
            background: `radial-gradient(circle at 32% 30%, #fff9, ${world.color} 38%, #000a 130%)`,
            boxShadow: `0 0 28px ${world.color}55`,
          }}
        >
          {Icon && (
            <motion.span
              aria-hidden
              className="flex drop-shadow-[0_1px_2px_#000a]"
              animate={{ rotate: [-10, 10, -10] }}
              transition={{ duration: 4 + (order % 3), repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon style={{ width: diameter * 0.52, height: diameter * 0.52 }} />
            </motion.span>
          )}
        </span>
        <span className="font-serif text-lg leading-none sm:text-xl">
          {world.name}
        </span>
      </motion.button>
    </motion.div>
  );
}
