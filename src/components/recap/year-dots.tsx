"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { months, streams, type StreamId } from "@/data/recap/year";

const columns = months.map((month, m) => ({
  month,
  total: streams.reduce((sum, s) => sum + s.commits[m], 0),
  dots: streams.flatMap((s) =>
    Array.from({ length: s.commits[m] }, () => ({ id: s.id, color: s.color })),
  ),
}));

/** One dot per commit, stacked by month. */
export function YearDots() {
  const [active, setActive] = useState<StreamId | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Highlight a project">
        {streams.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={active === s.id}
            onClick={() => setActive(active === s.id ? null : s.id)}
            className="flex min-h-11 items-center gap-2.5 rounded-full border-2 border-ink/15 px-4 text-left font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className={`size-3.5 shrink-0 rounded-full ring-1 ring-white/60 ${s.color}`} />
            {s.name}
            <span className="tabular-nums opacity-70">{s.commits.reduce((a, b) => a + b, 0)}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-6 gap-x-3 gap-y-10 md:grid-cols-12 md:gap-x-4">
        {columns.map(({ month, total, dots }, c) => (
          <div key={month} className="flex flex-col justify-end">
            <div className="flex flex-wrap-reverse content-start gap-[2px]">
              {dots.map((dot, i) => (
                <motion.span
                  key={i}
                  className={`aspect-square w-[calc((100%-14px)/8)] rounded-full ${dot.color}`}
                  initial={{ y: -18 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  animate={{ opacity: active && active !== dot.id ? 0.13 : 1 }}
                  transition={{
                    y: { type: "spring", stiffness: 320, damping: 17, delay: c * 0.03 + i * 0.002 },
                    opacity: { duration: 0.2 },
                  }}
                />
              ))}
            </div>
            <p className="mt-3 border-t-2 border-ink pt-2 font-display text-lg leading-tight font-bold">
              {month}
              <span className="block font-sans text-sm font-normal tabular-nums">
                {total || "none"}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
