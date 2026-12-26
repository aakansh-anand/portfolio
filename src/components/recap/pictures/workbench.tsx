"use client";

import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

function Demo({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <li className="flex flex-col">
      <div className="flex h-[340px] flex-col rounded-3xl bg-[#fbfaf3] p-4 sm:p-5">{children}</div>
      <h3 className="mt-4 font-display text-2xl leading-tight font-bold">{title}</h3>
      <p className="mt-1.5 text-pretty">{text}</p>
    </li>
  );
}

const main = "min-h-12 cursor-pointer rounded-xl bg-ink px-4 font-semibold text-white";

/* ---------- Rewards: border light, counter and sparks ---------- */

function Rewards() {
  const reduced = useReducedMotion();
  const amount = useMotionValue(120);
  const label = useTransform(amount, (v) => `$${Math.round(v)}`);
  const total = useRef(120);
  const [burst, setBurst] = useState(0);

  function claim() {
    total.current += 25;
    setBurst((n) => n + 1);
    if (reduced) amount.set(total.current);
    else animate(amount, total.current, { type: "spring", stiffness: 90, damping: 18 });
  }

  return (
    <>
      <div className="relative grid flex-1 place-items-center overflow-hidden rounded-2xl bg-ink/10 p-[3px]">
        {/* The light is a turning gradient, seen only where the card leaves a gap. */}
        <motion.div
          aria-hidden="true"
          className="absolute aspect-square w-[160%] bg-[conic-gradient(transparent_0_78%,#e5a967_90%,#01032b_97%,transparent)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, ease: "linear", repeat: Infinity }}
        />
        <div className="relative grid size-full place-items-center rounded-[14px] bg-white text-center">
          <div>
            <p className="font-medium">Rewards earned</p>
            <motion.p className="font-display text-6xl font-bold tabular-nums">{label}</motion.p>
          </div>
          {burst > 0 && !reduced && (
            <div key={burst} aria-hidden="true" className="absolute top-1/2 left-1/2">
              {Array.from({ length: 14 }, (_, i) => {
                const angle = (i / 14) * Math.PI * 2;
                const reach = 80 + (i % 3) * 26;
                return (
                  <motion.span
                    key={i}
                    className={`absolute size-3 rounded-full ${["bg-gold", "bg-cobalt", "bg-tomato"][i % 3]}`}
                    initial={{ x: 0, y: 0, scale: 1 }}
                    animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, scale: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
      <button type="button" onClick={claim} className={`${main} mt-3`}>Claim a reward</button>
    </>
  );
}

/* ---------- Pop-ups: which one shows, and why ---------- */

const promos = {
  verify: { title: "Verify your identity", text: "Unlock higher limits first.", color: "bg-cobalt text-white" },
  invest: { title: "Make your first investment", text: "You're verified. Pick a plan.", color: "bg-sun text-ink" },
  refer: { title: "Invite a friend", text: "You're all set, so share it.", color: "bg-turf text-white" },
};

function Popups() {
  const [verified, setVerified] = useState(false);
  const [invested, setInvested] = useState(false);
  const promo = promos[!verified ? "verify" : !invested ? "invest" : "refer"];

  const toggle = (name: string, on: boolean, set: (on: boolean) => void) => (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => set(!on)}
      className="flex min-h-11 cursor-pointer items-center justify-between gap-3 font-medium"
    >
      {name}
      <span className={`flex h-7 w-12 items-center rounded-full p-1 transition-colors ${on ? "justify-end bg-turf" : "bg-ink/35"}`}>
        <motion.span layout className="size-5 rounded-full bg-white" transition={{ type: "spring", stiffness: 500, damping: 32 }} />
      </span>
    </button>
  );

  return (
    <>
      <div className="relative grid flex-1 place-items-center overflow-hidden rounded-2xl bg-ink/15 p-4" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={promo.title}
            className={`w-full max-w-64 rounded-2xl p-5 shadow-[0_10px_0_rgb(18_25_42/0.18)] ${promo.color}`}
            initial={{ y: 220, rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            exit={{ y: -220, rotate: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            <p className="font-display text-2xl leading-tight font-bold">{promo.title}</p>
            <p className="mt-1.5">{promo.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-2 grid">
        {toggle("Identity verified", verified, setVerified)}
        {toggle("Has invested", invested, setInvested)}
      </div>
    </>
  );
}

/* ---------- Deep links: land on the right row ---------- */

const rows = ["Starter", "Weekly", "Monthly", "Quarterly", "Half-year", "Yearly", "Long term", "Flexible"].map(
  (plan, i) => ({ plan, reward: 4 + i * 3 }),
);

function DeepLink() {
  const list = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState<{ index: number; visit: number } | null>(null);
  const next = target ? (target.index + 5) % rows.length : 5;

  useEffect(() => {
    const box = list.current;
    if (!target || !box) return;
    const row = box.children[target.index] as HTMLElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({
      top: row.offsetTop - box.clientHeight / 2 + row.clientHeight / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [target]);

  return (
    <>
      <div ref={list} tabIndex={0} aria-label="Investments" role="group" className="relative flex-1 space-y-1.5 overflow-y-auto rounded-2xl bg-ink/10 p-2">
        {rows.map((row, i) => (
          <div key={row.plan} className="relative flex h-14 items-center justify-between overflow-hidden rounded-xl bg-white px-4">
            {target?.index === i && (
              <motion.span
                key={target.visit}
                aria-hidden="true"
                className="absolute inset-0 bg-sun"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 3, duration: 0.8 }}
              />
            )}
            <span className="relative font-semibold">{row.plan} plan</span>
            <span className="relative tabular-nums">${row.reward} reward</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setTarget({ index: next, visit: (target?.visit ?? 0) + 1 })}
        className={`${main} mt-3`}
      >
        Where did ${rows[next].reward} come from?
      </button>
    </>
  );
}

/** Three interactions from Pocketfolio, rebuilt from scratch with made-up data. */
export function Workbench() {
  return (
    <div>
      <h3 className="font-display text-3xl font-bold sm:text-4xl">Three details I enjoyed building</h3>
      <p className="mt-2 mb-8 max-w-[62ch] text-lg">Rebuilt here from scratch with made-up numbers. Go ahead and press things.</p>
      <ul className="grid gap-x-6 gap-y-12 lg:grid-cols-3">
        <Demo title="A reward that feels like one" text="Shared springs, a light that travels round the card, counting numbers and a burst of sparks.">
          <Rewards />
        </Demo>
        <Demo title="Pop-ups that know the moment" text="One promo at a time, chosen by what the person has already done.">
          <Popups />
        </Demo>
        <Demo title="Links that land on the row" text="Open a reward and the list scrolls to its investment, lights it up for three seconds, then lets go.">
          <DeepLink />
        </Demo>
      </ul>
    </div>
  );
}
