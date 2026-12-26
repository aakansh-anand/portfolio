"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { areas, pullRequests, type Area } from "@/data/recap/pull-requests";

const days = Array.from({ length: 24 }, (_, i) => i + 1);
const look = {
  merged: "bg-tomato border-tomato",
  open: "bg-transparent border-tomato",
  closed: "bg-ink/20 border-transparent",
};

/** December, one block per pull request, on the day it was opened. */
export function PullRequests() {
  const [area, setArea] = useState<Area | null>(null);
  const shown = area ? pullRequests.filter((pr) => pr.area === area) : pullRequests;
  const merged = shown.filter((pr) => pr.state === "merged").length;

  return (
    <div>
      <p className="font-display text-2xl font-bold" aria-live="polite">
        {area ?? "All areas"}: {shown.length} opened, {merged} merged
      </p>
      <div className="mt-6 grid h-80 grid-cols-[repeat(24,minmax(0,1fr))] items-end gap-[3px] border-b-2 border-ink sm:h-[360px] sm:gap-1.5">
        {days.map((day) => (
          <div key={day} className="flex flex-col-reverse gap-[3px] pb-1 sm:gap-1">
            {pullRequests.filter((pr) => pr.day === day).map((pr, i) => (
              <motion.span
                key={i}
                className={`h-5 rounded-[3px] border-2 sm:h-6 ${look[pr.state]}`}
                initial={{ y: -40 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                animate={{ opacity: area && pr.area !== area ? 0.12 : 1 }}
                transition={{
                  y: { type: "spring", stiffness: 300, damping: 20, delay: day * 0.02 + i * 0.03 },
                  opacity: { duration: 0.2 },
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-sm font-medium">
        <span>1 December</span>
        <span>24 December</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
        {(["merged", "open", "closed"] as const).map((state) => (
          <span key={state} className="flex items-center gap-2">
            <span className={`h-4 w-3 rounded-[3px] border-2 ${look[state]}`} />
            {{ merged: "Merged", open: "Still open", closed: "Closed without merging" }[state]}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Highlight an area">
        {areas.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={area === name}
            onClick={() => setArea(area === name ? null : name)}
            className="min-h-11 cursor-pointer rounded-full border-2 border-ink/25 px-4 font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
