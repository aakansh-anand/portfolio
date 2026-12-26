"use client";

import { motion } from "motion/react";
import { lanes, months } from "@/data/recap/year";

const dayOfYear = ([month, day]: [number, number]) =>
  (Date.UTC(2026, month - 1, day) - Date.UTC(2026, 0, 1)) / 86_400_000;
const percent = (days: number) => `${(days / 365) * 100}%`;

/** Who the work was for, laid along the year. */
export function YearLanes() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-12">
        {months.map((m) => <div key={m} className="border-l border-ink/15" />)}
      </div>
      <div className="relative grid grid-cols-12 border-b-2 border-ink pb-1 text-sm font-semibold sm:text-base">
        {months.map((m) => (
          <span key={m} className="pl-1 sm:pl-2">
            <span className="sm:hidden">{m[0]}</span>
            <span className="hidden sm:inline">{m}</span>
          </span>
        ))}
      </div>
      <ul className="relative space-y-2 py-4">
        {lanes.map((lane, i) => {
          const from = dayOfYear(lane.from);
          const to = dayOfYear(lane.to) + 1;
          // Long bars hold their own label. The rest sit beside the bar, on the side with room.
          const inside = to - from > 90;
          const late = !inside && from > 180;
          const paper = inside ? "" : "bg-white";
          return (
            <li key={lane.name}>
              <a href={lane.href} className="group relative block h-12">
                <motion.span
                  className={`absolute inset-y-0 rounded-lg ${lane.color}`}
                  style={{
                    left: percent(from),
                    width: percent(to - from),
                    originX: 0,
                  }}
                  initial={{ scaleX: 0.3 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 20, delay: i * 0.05 }}
                />
                <span
                  className={`absolute inset-y-0 flex flex-col justify-center px-2.5 leading-tight whitespace-nowrap ${inside ? lane.color : ""} ${inside ? "rounded-lg" : ""}`}
                  style={late ? { right: percent(365 - from) } : { left: percent(inside ? from : to) }}
                >
                  <span className={`${paper} font-display text-lg leading-tight font-bold underline-offset-4 group-hover:underline ${late ? "text-right" : ""}`}>
                    {lane.name}
                  </span>
                  <span className={`hidden ${paper} text-sm leading-tight sm:block ${late ? "text-right" : ""}`}>{lane.dates}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
