"use client";

import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCloseLine,
} from "@remixicon/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import * as React from "react";
import { TechIcon } from "@/components/site/TechIcon";
import { AppScreen } from "@/components/work/AppScreen";
import { type World, worlds } from "@/data/work";

const EASE = [0.16, 1, 0.3, 1] as const;
/** Scroll or swipe distance that closes the dive. */
const PULL = 120;
const rise = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: EASE },
});

export function WorldDive({
  world,
  from,
  onClose,
  onTravel,
}: {
  world?: World;
  from?: { x: number; y: number };
  onClose: () => void;
  onTravel: (id: string) => void;
}) {
  const origin = from ? `${from.x}px ${from.y}px` : "50% 50%";
  const scroll = useScrollToClose(onClose);

  return (
    <Dialog.Root open={!!world} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {world && (
          <Dialog.Portal forceMount>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                {...scroll}
                className="fixed inset-0 z-10000 flex flex-col overflow-clip bg-background"
                initial={{ clipPath: `circle(0% at ${origin})` }}
                animate={{ clipPath: `circle(150% at ${origin})` }}
                exit={{ clipPath: `circle(0% at ${origin})` }}
                transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
              >
                <Scenes key={world.id} world={world} onTravel={onTravel} />
                <Dialog.Close
                  aria-label="Back to the universe"
                  className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-border hover:bg-accent sm:right-8 sm:top-8"
                >
                  <RiCloseLine className="size-5" />
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/**
 * Closes on a scroll or swipe. A scene taller than the screen scrolls first:
 * only a new gesture that starts at its end counts.
 */
function useScrollToClose(onClose: () => void) {
  const wheel = React.useRef({ total: 0, time: 0, scrolled: false });
  const touch = React.useRef<{ y: number; up: boolean; down: boolean }>(null);

  const edges = (root: Element) => {
    const el = root.querySelector("[data-scenes]");
    return {
      up: !el || el.scrollTop <= 0,
      down: !el || el.scrollTop + el.clientHeight >= el.scrollHeight - 1,
    };
  };

  return {
    onWheel: (e: React.WheelEvent) => {
      if (e.ctrlKey) return; // pinch zoom
      const state = wheel.current;
      // A pause starts a new gesture.
      if (e.timeStamp - state.time > 200) {
        state.total = 0;
        state.scrolled = false;
      }
      state.time = e.timeStamp;
      const edge = edges(e.currentTarget);
      if (!(e.deltaY > 0 ? edge.down : edge.up)) state.scrolled = true;
      if (state.scrolled) return;
      state.total += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (Math.abs(state.total) >= PULL) onClose();
    },
    onTouchStart: (e: React.TouchEvent) => {
      // Toolkit chips are draggable, so dragging one is not a swipe.
      const chip = (e.target as Element).closest(".cursor-grab");
      touch.current =
        e.touches.length === 1 && !chip
          ? { y: e.touches[0].clientY, ...edges(e.currentTarget) }
          : null;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const start = touch.current;
      if (!start) return;
      const by = start.y - e.changedTouches[0].clientY;
      if ((by >= PULL && start.down) || (by <= -PULL && start.up)) onClose();
    },
  };
}

function Scenes({
  world,
  onTravel,
}: {
  world: World;
  onTravel: (id: string) => void;
}) {
  const scenes = [
    "Arrival",
    world.flow.length > 0 && "How it works",
    world.facts.length > 0 && "What I did",
    world.feature?.name,
    world.stack.length > 0 && "Toolkit",
  ].filter((s): s is string => !!s);
  const [index, setIndex] = React.useState(0);
  const scene = scenes[index];
  const next = worlds[(worlds.indexOf(world) + 1) % worlds.length];

  const step = (by: number) =>
    setIndex((i) => Math.min(Math.max(i + by, 0), scenes.length - 1));

  return (
    <div
      className="flex h-full flex-col"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {/* The world itself, now a horizon you have landed beside */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-[60vmax] left-1/2 size-[90vmax] -translate-x-1/2 rounded-full opacity-25 blur-2xl"
        style={{ background: world.color }}
        initial={{ y: "30%" }}
        animate={{ y: `${-index * 3}%`, rotate: index * 20 }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      <div
        data-scenes
        className="relative flex min-h-0 flex-1 overflow-y-auto px-6 py-20"
      >
        <AnimatePresence mode="wait">
          <motion.section
            key={scene}
            className="m-auto w-full max-w-4xl"
            exit={{ opacity: 0, y: -30, transition: { duration: 0.25 } }}
          >
            {scene === "Arrival" && (
              <div className="text-center">
                <Dialog.Title className="my-4 font-serif text-7xl leading-none sm:text-9xl">
                  {[...world.name].map((letter, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ delay: 0.25 + i * 0.04, duration: 0.8, ease: EASE }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </Dialog.Title>
                <motion.p {...rise(3)} className="font-serif text-2xl text-balance sm:text-3xl">
                  {/* A marker stroke in the world's colour, swept under the line */}
                  <motion.span
                    className="box-decoration-clone bg-no-repeat px-1 [background-position:0_90%]"
                    style={{ backgroundImage: `linear-gradient(${world.color}88, ${world.color}88)` }}
                    initial={{ backgroundSize: "0% 35%" }}
                    animate={{ backgroundSize: "100% 35%" }}
                    transition={{ delay: 1, duration: 0.9, ease: EASE }}
                  >
                    {world.title}
                  </motion.span>
                </motion.p>
                <motion.p {...rise(5)} className="mx-auto mt-6 max-w-xl text-pretty text-muted-foreground">
                  {world.text}
                </motion.p>
              </div>
            )}

            {world.feature && scene === world.feature.name && (
              <Feature feature={world.feature} />
            )}

            {scene === "What I did" && (
              <ul className="space-y-8">
                {world.facts.map((fact, i) => (
                  <motion.li key={fact} {...rise(i)} className="border-t border-border pt-4">
                    <span className="font-serif text-3xl leading-tight text-balance sm:text-4xl">
                      {fact}
                    </span>
                  </motion.li>
                ))}
              </ul>
            )}

            {scene === "How it works" && <Walkthrough flow={world.flow} />}

            {scene === "Toolkit" && (
              <ul className="flex flex-wrap justify-center gap-3">
                {world.stack.map((tool, i) => (
                  <motion.li
                    key={tool}
                    drag
                    dragSnapToOrigin
                    className="flex cursor-grab items-center gap-3 rounded-full border border-border bg-background px-6 py-3 font-serif text-2xl active:cursor-grabbing"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", delay: i * 0.06 }}
                  >
                    <TechIcon name={tool} className="size-6" />
                    {tool}
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-3 px-4 pb-6">
        {scenes.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous scene"
              className="rounded-full border border-border p-3 hover:bg-accent disabled:opacity-30"
            >
              <RiArrowLeftLine className="size-4" />
            </button>
            {scenes.map((name, i) => (
              <button
                key={name}
                onClick={() => setIndex(i)}
                aria-current={i === index ? "step" : undefined}
                className={`relative rounded-full px-3 py-1.5 text-sm font-bold transition-colors ${i === index ? "text-background" : "text-muted-foreground hover:text-foreground"}`}
              >
                {i === index && (
                  <motion.span
                    layoutId="scene-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            ))}
            <button
              onClick={() => step(1)}
              disabled={index === scenes.length - 1}
              aria-label="Next scene"
              className="rounded-full border border-border p-3 hover:bg-accent disabled:opacity-30"
            >
              <RiArrowRightLine className="size-4" />
            </button>
          </>
        )}
        <div className="flex w-full justify-center gap-5 text-xs text-muted-foreground">
          {world.recap && (
            <Link href={world.recap} className="hover:text-foreground">
              Read it in the 2026 recap
            </Link>
          )}
          <button onClick={() => onTravel(next.id)} className="hover:text-foreground">
            Next world: {next.name}
          </button>
        </div>
      </div>
    </div>
  );
}

function Walkthrough({ flow }: { flow: World["flow"] }) {
  const [at, setAt] = React.useState(0);
  const current = flow[at];
  const last = flow.length - 1;
  const control =
    "flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm hover:bg-accent disabled:opacity-30";

  return (
    <div className="text-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={at}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <AppScreen screen={current.screen} />
          <h3 className="mb-2 mt-5 font-serif text-3xl text-balance sm:text-5xl">
            {current.title}
          </h3>
          <p className="mx-auto min-h-12 max-w-xl text-pretty text-muted-foreground">
            {current.text}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={() => setAt(at - 1)} disabled={at === 0} className={control}>
          <RiArrowLeftLine className="size-4" />
          Back
        </button>
        <div className="flex">
          {flow.map((item, i) => (
            <button
              key={item.title}
              onClick={() => setAt(i)}
              aria-label={item.title}
              aria-current={i === at ? "step" : undefined}
              className="flex size-6 items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all ${i === at ? "w-5 bg-foreground" : "w-2 bg-muted-foreground"}`}
              />
            </button>
          ))}
        </div>
        <button onClick={() => setAt(at + 1)} disabled={at === last} className={control}>
          Next
          <RiArrowRightLine className="size-4" />
        </button>
      </div>
    </div>
  );
}

function Feature({ feature }: { feature: NonNullable<World["feature"]> }) {
  return (
    <div className="text-center">
      <motion.h3 {...rise(0)} className="font-serif text-4xl text-balance sm:text-6xl">
        {feature.title}
      </motion.h3>

      <div className="my-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <motion.span
          {...rise(1)}
          className="rounded-full border border-dashed border-border px-5 py-3 font-mono text-xs text-muted-foreground line-through"
        >
          {feature.from}
        </motion.span>
        <span aria-hidden className="relative h-8 w-px bg-border sm:h-px sm:w-32">
          <motion.span
            className="absolute -left-1 -top-1 size-2 rounded-full bg-foreground sm:-top-[3px]"
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <RiArrowRightLine className="absolute -right-2 -top-2 hidden size-4 sm:block" />
        </span>
        <motion.span
          {...rise(4)}
          className="rounded-full bg-foreground px-5 py-3 font-mono text-xs font-bold text-background"
        >
          {feature.to}
        </motion.span>
      </div>

      <motion.p {...rise(5)} className="mx-auto max-w-xl text-pretty text-muted-foreground">
        {feature.text}
      </motion.p>
      <ul className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
        {feature.points.map((point, i) => (
          <motion.li
            key={point}
            {...rise(6 + i)}
            className="rounded-2xl border border-border bg-background/60 p-4 text-sm"
          >
            {point}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
