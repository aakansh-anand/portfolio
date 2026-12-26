"use client";

import { motion, Reorder } from "motion/react";
import { useState } from "react";

type Stop = { city: string; plan: string; shape: "palace" | "fort" | "dunes" | "lake" };

const trip: Stop[] = [
  { city: "Jaipur", plan: "Hawa Mahal and the old bazaars", shape: "palace" },
  { city: "Jodhpur", plan: "Mehrangarh Fort before the heat", shape: "fort" },
  { city: "Jaisalmer", plan: "A night out in the dunes", shape: "dunes" },
  { city: "Udaipur", plan: "Boat on Lake Pichola at dusk", shape: "lake" },
];

function Scene({ shape }: { shape: Stop["shape"] }) {
  return (
    <svg viewBox="0 0 96 72" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <rect width="96" height="72" fill={shape === "lake" ? "#f7b267" : "#ffd98a"} />
      <circle cx="74" cy="18" r="9" fill="#fff4d2" />
      {shape === "palace" && (
        <>
          <path d="M14 72 V40 h10 V28 h12 V18 h24 V28 h12 V40 h10 V72Z" fill="#d8604c" />
          <path d="M60 72 V18 v10 h12 v12 h10 v32Z" fill="#b84a3a" />
          {[20, 34, 48, 62, 74].map((x) => (
            <path key={x} d={`M${x - 3} 60 v-8 a3 4 0 0 1 6 0 v8Z`} fill="#ffe9c9" />
          ))}
          {[40, 48, 56].map((x) => (
            <path key={x} d={`M${x - 2} 40 v-6 a2 3 0 0 1 4 0 v6Z`} fill="#ffe9c9" />
          ))}
        </>
      )}
      {shape === "fort" && (
        <>
          <path d="M0 72 V56 L20 46 H78 L96 58 V72Z" fill="#8a4b32" />
          <path d="M18 48 V28 h5 v4 h5 v-4 h5 v4 h8 V20 h5 v4 h5 v-4 h5 v12 h8 v-4 h5 v4 h5 v-4 h5 v20Z" fill="#b8683f" />
          <path d="M60 32 h8 v-4 h5 v4 h5 v-4 h5 v20 H60Z" fill="#9a5434" />
          <path d="M42 48 v-8 a5 6 0 0 1 10 0 v8Z" fill="#5a2f22" />
        </>
      )}
      {shape === "dunes" && (
        <>
          <path d="M0 50 Q26 30 52 48 T96 42 V72 H0Z" fill="#eda24a" />
          <path d="M0 62 Q34 40 58 58 T96 56 V72 H0Z" fill="#d17f2f" />
          <path d="M34 50 L46 32 L58 50Z" fill="#fff4d2" />
          <path d="M46 32 L58 50 H49Z" fill="#d8604c" />
        </>
      )}
      {shape === "lake" && (
        <>
          <path d="M0 46 Q20 28 40 42 T96 36 V54 H0Z" fill="#8f5a78" />
          <rect y="50" width="96" height="22" fill="#33688f" />
          <path d="M26 52 V38 h6 a6 6 0 0 1 12 0 h8 a6 6 0 0 1 12 0 h6 V52Z" fill="#fff4e2" />
          <path d="M32 62 h30 M50 67 h26" stroke="#9cc6de" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/** Drag a day, or use its arrows, and the trip renumbers itself. */
export function Itinerary() {
  const [stops, setStops] = useState(trip);

  function move(from: number, by: number) {
    const next = [...stops];
    const [stop] = next.splice(from, 1);
    next.splice(from + by, 0, stop);
    setStops(next);
  }

  return (
    <div>
      <Reorder.Group axis="y" values={stops} onReorder={setStops} className="space-y-3">
        {stops.map((stop, i) => (
          <Reorder.Item
            key={stop.city}
            value={stop}
            whileDrag={{ scale: 1.03, rotate: -1 }}
            className="grid cursor-grab touch-pan-y grid-cols-[88px_minmax(0,1fr)_auto] items-center overflow-hidden rounded-2xl bg-white select-none active:cursor-grabbing sm:grid-cols-[132px_minmax(0,1fr)_auto]"
          >
            <div className="h-24 sm:h-28"><Scene shape={stop.shape} /></div>
            <div className="px-4 py-2">
              <p className="text-sm font-medium">
                <motion.span key={i} initial={{ y: -8 }} animate={{ y: 0 }} className="inline-block">
                  Day {i + 1}
                </motion.span>
              </p>
              <p className="font-display text-2xl leading-tight font-bold">{stop.city}</p>
              <p className="text-[15px] leading-snug">{stop.plan}</p>
            </div>
            <div className="flex flex-col pr-1.5">
              {([-1, 1] as const).map((by) => (
                <button
                  key={by}
                  type="button"
                  disabled={i + by < 0 || i + by >= stops.length}
                  onClick={() => move(i, by)}
                  aria-label={`Move ${stop.city} ${by < 0 ? "earlier" : "later"}`}
                  className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-linen disabled:opacity-25"
                >
                  <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                    <path d={by < 0 ? "M3 10l5-5 5 5" : "M3 6l5 5 5-5"} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="mt-4 font-medium">A sample trip. Drag a day to replan it.</p>
    </div>
  );
}
