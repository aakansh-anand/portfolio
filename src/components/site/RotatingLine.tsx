"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import * as React from "react";

/** One sentence at a time: moves on by itself, or on click. */
export function RotatingLine({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  const [at, setAt] = React.useState(0);
  const next = React.useCallback(
    () => setAt((i) => (i + 1) % lines.length),
    [lines.length],
  );

  // A new timer per line, so a click gets its full reading time too.
  React.useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(next, 4000);
    return () => clearTimeout(timer);
  }, [at, next, reduce]);

  return (
    <button
      type="button"
      onClick={next}
      title="Show another line"
      className="block min-h-16 cursor-pointer text-left hover:text-foreground sm:min-h-8"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={at}
          className="block"
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
          transition={{ duration: 0.3 }}
        >
          {lines[at]}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
