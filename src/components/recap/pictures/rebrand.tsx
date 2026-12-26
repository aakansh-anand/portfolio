"use client";

import { motion } from "motion/react";
import { useState } from "react";

const brands = [
  { name: "Northgate", color: "#ffc62b", on: "#12192a", radius: 6 },
  { name: "Halcyon", color: "#0f8f8c", on: "#ffffff", radius: 16 },
  { name: "Redfern", color: "#d9382c", on: "#ffffff", radius: 2 },
  { name: "Orchid", color: "#b3399b", on: "#ffffff", radius: 26 },
];

const line = "M0 96 C30 84 46 100 74 80 S118 40 148 58 S196 82 226 50 S274 30 300 12";

/** A small client portal that takes on whichever broker's brand is chosen. */
export function Rebrand() {
  const [index, setIndex] = useState(0);
  const [dark, setDark] = useState(false);
  const brand = brands[index];
  const surface = dark ? "#171c28" : "#ffffff";
  const text = dark ? "#f4f5f8" : "#12192a";
  const quiet = dark ? "#2a3142" : "#e8eaf0";
  const ease = { duration: 0.35 };

  return (
    <div>
      <motion.div
        className="overflow-hidden shadow-[0_18px_0_rgb(18_25_42/0.35)]"
        initial={false}
        animate={{ backgroundColor: surface, color: text, borderRadius: brand.radius + 4 }}
        transition={ease}
      >
        <motion.div
          className="flex h-14 items-center justify-between px-4"
          initial={false}
          animate={{ backgroundColor: brand.color, color: brand.on }}
          transition={ease}
        >
          <motion.span
            key={brand.name}
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            className="font-display text-xl font-bold"
          >
            {brand.name}
          </motion.span>
          <span className="font-medium">Client portal</span>
        </motion.div>

        <div className="grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[120px_minmax(0,1fr)]">
          <ul className="space-y-1 p-3 text-sm font-medium sm:text-base">
            {["Home", "Deposit", "Accounts", "Profile"].map((item, i) => (
              <motion.li
                key={item}
                className="px-2 py-2"
                initial={false}
                animate={{
                  borderRadius: brand.radius / 2,
                  backgroundColor: i === 0 ? brand.color : surface,
                  color: i === 0 ? brand.on : text,
                }}
                transition={ease}
              >
                {item}
              </motion.li>
            ))}
          </ul>
          <div className="space-y-3 p-3 sm:p-4">
            <motion.div
              className="p-3"
              initial={false}
              animate={{ borderRadius: brand.radius, backgroundColor: quiet }}
              transition={ease}
            >
              <p className="font-medium">Equity</p>
              <svg viewBox="0 0 300 110" className="mt-2 block w-full" aria-hidden="true">
                <motion.path
                  d={line}
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ stroke: brand.color }}
                  transition={ease}
                />
              </svg>
            </motion.div>
            <div className="grid grid-cols-2 gap-3 text-center text-sm font-semibold sm:text-base">
              <motion.span
                className="py-3"
                initial={false}
                animate={{ borderRadius: brand.radius, backgroundColor: brand.color, color: brand.on }}
                transition={ease}
              >
                Deposit
              </motion.span>
              <motion.span
                className="py-3"
                initial={false}
                animate={{ borderRadius: brand.radius, backgroundColor: quiet, color: text }}
                transition={ease}
              >
                Withdraw
              </motion.span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-9 flex flex-wrap items-center gap-2" role="group" aria-label="Choose a brand">
        {brands.map((b, i) => (
          <button
            key={b.name}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 font-medium text-white"
          >
            {i === index && (
              <motion.span
                layoutId="brand"
                className="absolute inset-0 rounded-full border-2 border-white"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="size-4 rounded-full border border-white/70" style={{ background: b.color }} />
            {b.name}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
          className="min-h-11 cursor-pointer rounded-full bg-white px-4 font-medium text-ink sm:ml-auto"
        >
          {dark ? "Light mode" : "Dark mode"}
        </button>
      </div>
      <p className="mt-3 text-sm">Made-up brokers, to show the idea.</p>
    </div>
  );
}
