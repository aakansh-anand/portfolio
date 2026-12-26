"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { Moment } from "@/data/recap/year";

const FIRST = 6;

/** What happened, in order. Longer stories open on request. */
export function Story({ name, moments }: { name: string; moments: Moment[] }) {
  const [open, setOpen] = useState(false);
  const rest = moments.length > FIRST + 1 ? moments.length - FIRST : 0;
  const shown = open || !rest ? moments : moments.slice(0, FIRST);

  return (
    <div>
      <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((moment, i) => (
          <motion.li
            key={moment.title}
            initial={i >= FIRST ? { y: 24 } : false}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24, delay: Math.max(0, i - FIRST) * 0.04 }}
            className="border-t-2 border-current pt-3"
          >
            <p className="font-medium">{moment.when}</p>
            <h3 className="mt-1 font-display text-2xl leading-tight font-bold">{moment.title}</h3>
            <p className="mt-2 max-w-[60ch] text-pretty">{moment.text}</p>
          </motion.li>
        ))}
      </ol>
      {rest > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-8 min-h-12 cursor-pointer rounded-full border-2 border-current px-6 font-semibold"
        >
          {open ? "Show less" : `Show ${rest} more from ${name}`}
        </button>
      )}
    </div>
  );
}
