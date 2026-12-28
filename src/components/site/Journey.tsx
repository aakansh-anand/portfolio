"use client";

import {
  type RemixiconComponentType,
  RiBitCoinLine,
  RiExchangeDollarLine,
  RiFootballLine,
  RiGovernmentLine,
  RiPlaneLine,
  RiSafe2Line,
  RiSeedlingLine,
  RiWallet3Line,
} from "@remixicon/react";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import * as React from "react";
import { TechIcon } from "@/components/site/TechIcon";
import { learning } from "@/data/recap/year";

type Stop = {
  when: string;
  title: string;
  line: string;
  icon: RemixiconComponentType;
  color: string;
  tech: string[];
  world?: string;
  lessons?: string[];
};

const STOPS: Stop[] = [
  { when: "January", title: "SportsOTG", line: "Turf booking, desk to phone.", icon: RiFootballLine, color: "#1f9d6b", tech: ["Next.js", "RTK Query", "React Native"], world: "sportsotg" },
  { when: "April", title: "SetupFX", line: "One portal, many brands.", icon: RiExchangeDollarLine, color: "#4a68ff", tech: ["React", "TypeScript", "Vite"], world: "setupfx" },
  { when: "May", title: "Pocketfolio", line: "Money that moves between people.", icon: RiWallet3Line, color: "#e5a967", tech: ["Redux Toolkit", "Socket.IO", "Recharts"], world: "pocketfolio" },
  { when: "June", title: "ZentoEra", line: "A globe, drawn point by point.", icon: RiBitCoinLine, color: "#4fa3a5", tech: ["Three.js", "SVG"], world: "zentoera" },
  { when: "May to September", title: "Learning the back end", line: "Courses between the sprints.", icon: RiSeedlingLine, color: "#eab308", tech: [], lessons: learning.map((item) => item.what) },
  { when: "September", title: "MakeEasyBooking", line: "A whole trip in one place.", icon: RiPlaneLine, color: "#f29c8b", tech: ["React", "Motion"], world: "makeeasybooking" },
  { when: "October and November", title: "Resulted in Kosh", line: "My own finance tracker, schema to screen.", icon: RiSafe2Line, color: "#8b7cf6", tech: ["NestJS", "Postgres", "Drizzle"], world: "kosh" },
  { when: "December", title: "Asenion", line: "AI governance, redesigned.", icon: RiGovernmentLine, color: "#e2452a", tech: ["MUI", "GraphQL"], world: "asenion" },
];

/** A year as a road: the line draws itself as you scroll, stop by stop. */
export function Journey() {
  const road = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: road, offset: ["start 0.8", "end 0.6"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol ref={road} className="relative">
      <span aria-hidden className="absolute bottom-28 left-6 top-0 w-px bg-border sm:left-1/2" />
      <motion.span
        aria-hidden
        className="absolute bottom-28 left-6 top-0 w-0.5 origin-top -translate-x-px bg-sky-500 sm:left-1/2"
        style={{ scaleY: drawn }}
      />
      {STOPS.map((stop, i) => (
        <li
          key={stop.title}
          className={`relative flex min-h-56 items-center pl-20 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-16" : "sm:justify-end sm:pr-16 sm:text-right"}`}
        >
          <motion.span
            aria-hidden
            className={`absolute left-0 flex size-12 items-center justify-center rounded-full border-2 bg-background ${i % 2 ? "sm:-left-6" : "sm:left-auto sm:-right-6"}`}
            style={{ borderColor: stop.color, color: stop.color, boxShadow: `0 0 24px ${stop.color}55` }}
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ margin: "-20% 0px" }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <stop.icon className="size-5" />
          </motion.span>

          <motion.div
            initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs text-muted-foreground">{stop.when}</p>
            <h3 className="font-serif text-4xl sm:text-5xl">{stop.title}</h3>
            <p className="mt-1 text-muted-foreground">{stop.line}</p>
            <ul className={`mt-4 flex flex-wrap gap-2 ${i % 2 ? "" : "sm:justify-end"}`}>
              {stop.tech.map((name) => (
                <li key={name} title={name} className="flex size-9 items-center justify-center rounded-full border border-border">
                  <TechIcon name={name} />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
              {stop.lessons?.map((lesson) => (
                <li key={lesson} className="rounded-full border border-dashed border-border px-3 py-1 text-xs">
                  {lesson}
                </li>
              ))}
            </ul>
            {stop.world && (
              <Link href={`/work#${stop.world}`} className="mt-4 inline-block text-xs font-bold uppercase tracking-widest hover:text-sky-500">
                Fly in →
              </Link>
            )}
          </motion.div>
        </li>
      ))}
    </ol>
  );
}
