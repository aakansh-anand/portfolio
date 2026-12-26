"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const teams = ["Hawks", "Royals", "Titans", "Comets", "Strikers", "Falcons", "Rovers", "Lions"];

type Picks = [(string | null)[], (string | null)[], (string | null)[]];
const start: Picks = [["Hawks", "Titans", null, null], [null, null], [null]];

/** A knockout bracket: press a team to send it through. */
export function Bracket() {
  const [picks, setPicks] = useState<Picks>(start);
  const rounds = [teams, picks[0], picks[1]];
  const champion = picks[2][0];

  function advance(round: number, slot: number, team: string) {
    const next = picks.map((r) => [...r]) as Picks;
    const target = Math.floor(slot / 2);
    const previous = next[round][target];
    next[round][target] = team;
    // A changed result knocks the old winner out of every later round.
    if (previous && previous !== team) {
      for (let r = round + 1; r < 3; r++) {
        next[r] = next[r].map((t) => (t === previous ? null : t));
      }
    }
    setPicks(next);
  }

  return (
    <div className="relative rounded-2xl border-4 border-white/85 p-3 sm:p-5">
      {/* Pitch markings */}
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/20" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-40 -translate-1/2 rounded-full border-4 border-white/20" />

      <div className="relative grid grid-cols-3 gap-4 sm:gap-7">
        {rounds.map((slots, round) => (
          <div key={round} className="grid" style={{ gridTemplateRows: `repeat(${slots.length / 2}, minmax(0, 1fr))` }}>
            {Array.from({ length: slots.length / 2 }, (_, match) => (
              <div key={match} className="flex flex-col justify-center gap-1 py-1.5">
                {[0, 1].map((side) => {
                  const slot = match * 2 + side;
                  const team = slots[slot];
                  const winner = picks[round][match];
                  return (
                    <button
                      key={side}
                      type="button"
                      disabled={!team}
                      aria-pressed={!!team && winner === team}
                      aria-label={team ? `Send ${team} through` : "Waiting for a winner"}
                      onClick={() => team && advance(round, slot, team)}
                      className="h-11 overflow-hidden rounded-lg bg-white/15 px-2 text-left text-[15px] font-semibold text-white transition-colors enabled:cursor-pointer enabled:bg-white enabled:text-ink enabled:hover:bg-linen enabled:aria-pressed:bg-sun sm:px-3 sm:text-base"
                    >
                      <AnimatePresence mode="popLayout" initial={false}>
                        {team && (
                          <motion.span
                            key={team}
                            className="block"
                            initial={{ x: -60 }}
                            animate={{ x: 0 }}
                            exit={{ y: 40 }}
                            transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          >
                            {team}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex min-h-14 flex-wrap items-center justify-between gap-3 rounded-xl bg-ink px-4 py-2 text-white">
        <p className="font-display text-xl font-bold" aria-live="polite">
          {champion ? `${champion} take the cup` : "Press a team to send it through"}
        </p>
        <button
          type="button"
          onClick={() => setPicks([[null, null, null, null], [null, null], [null]])}
          className="min-h-11 cursor-pointer rounded-lg px-3 font-medium underline underline-offset-4"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
