"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const INK = "#12192a";
const loop = { repeat: Infinity, ease: "easeInOut" as const };

function EyesPoster() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <rect width="240" height="180" fill="#8fd0e8" />
      {[78, 162].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="90" rx="38" ry="50" fill="#fff" stroke={INK} strokeWidth="7" />
          <motion.g animate={{ x: [-14, 14, -14] }} transition={{ ...loop, duration: 2.4 }}>
            <circle cx={cx} cy="94" r="16" fill={INK} />
            <circle cx={cx - 6} cy="88" r="4.5" fill="#fff" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

function PortalPoster() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <rect width="240" height="180" fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={i}
          cx="120"
          cy="90"
          r="110"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          initial={{ scale: 0.15 + i * 0.2 }}
          animate={{ scale: [0.05, 1.25], opacity: [1, 0.1] }}
          transition={{ duration: 4, delay: -i * 0.8, repeat: Infinity, ease: "easeIn" }}
        />
      ))}
      <circle cx="120" cy="90" r="9" fill="#ffc62b" />
    </svg>
  );
}

function ArcadePoster() {
  const duck = ["..YYY...", ".YYYYY..", ".YYKYOO.", ".YYYYO..", "..YYY...", "YYYYYYY.", "YWWYYYY.", ".YYYYY..", "..O..O.."];
  const paint: Record<string, string> = { Y: "#ffd84a", K: INK, O: "#ff8a2a", W: "#efb22e" };
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true" shapeRendering="crispEdges">
      <rect width="240" height="180" fill="#5b3fb5" />
      <rect y="140" width="240" height="40" fill="#2fa36b" />
      <rect y="140" width="240" height="8" fill="#5fd08f" />
      {[[30, 40], [176, 28], [204, 74]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="8" height="8" fill="#fff" />
      ))}
      <motion.g animate={{ y: [0, -28, 0] }} transition={{ ...loop, duration: 1.1, repeatDelay: 0.5 }}>
        {duck.flatMap((row, r) =>
          [...row].map((c, x) =>
            paint[c] ? <rect key={`${r}-${x}`} x={76 + x * 11} y={41 + r * 11} width="11" height="11" fill={paint[c]} /> : null,
          ),
        )}
      </motion.g>
    </svg>
  );
}

const items: { name: string; when: string; text: string; href?: string; poster: ReactNode }[] = [
  {
    name: "Moving eyes",
    when: "April",
    text: "A looping SVG with Motion. The digits at the top of this page grew out of it.",
    href: "https://github.com/aakansh-anand/aakansh-web-playground",
    poster: <EyesPoster />,
  },
  {
    name: "Portfolio gateway",
    when: "April",
    text: "A portfolio you enter through a portal, with warp rings, light streaks and a way back out.",
    href: "https://github.com/aakansh-anand/portfolio",
    poster: <PortalPoster />,
  },
  {
    name: "Arcade portfolio",
    when: "October",
    text: "A designer's portfolio built as a game, with a pixel duck to steer through each chapter.",
    href: "https://github.com/Shane2316/Sharad-Portfolio",
    poster: <ArcadePoster />,
  },
];

export function Experiments() {
  return (
    <ul className="grid gap-x-6 gap-y-10 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.name}>
          <motion.a
            href={item.href}
            className="group block"
            initial="rest"
            whileHover="lift"
            whileFocus="lift"
          >
            <motion.div
              className="overflow-hidden rounded-2xl [&>svg]:block [&>svg]:w-full"
              variants={{ rest: { y: 0, rotate: 0 }, lift: { y: -8, rotate: -1.2 } }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
            >
              {item.poster}
            </motion.div>
            <h3 className="mt-4 font-display text-2xl font-bold underline-offset-4 group-hover:underline">
              {item.name}
            </h3>
          </motion.a>
          <p className="font-medium">{item.when}</p>
          <p className="mt-2 text-pretty">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
