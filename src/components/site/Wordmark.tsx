"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Serif headline. Letters rise in one by one, roll over in turn on hover
 * and drift apart as the page scrolls.
 */
export function Wordmark({ text }: { text: string }) {
  const { scrollY } = useScroll();

  return (
    <motion.h1
      aria-label={text}
      className="w-fit cursor-default font-serif text-8xl leading-none tracking-tight sm:text-9xl lg:text-[11rem]"
      initial="below"
      animate="rest"
      whileHover="rolled"
    >
      {[...text].map((letter, i) => (
        <Letter key={i} letter={letter} index={i} scrollY={scrollY} />
      ))}
    </motion.h1>
  );
}

function Letter({
  letter,
  index,
  scrollY,
}: {
  letter: string;
  index: number;
  scrollY: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const y = useTransform(scrollY, [0, 300], [0, reduce ? 0 : -(index + 1) * 12]);
  const transition = { duration: 0.7, ease: EASE, delay: index * 0.045 };

  return (
    <motion.span aria-hidden className="inline-block align-top" style={{ y }}>
      {/* The mask: one copy of the letter shows at a time */}
      <span className="relative block overflow-hidden px-[0.01em]">
        <motion.span
          className="block"
          variants={{ below: { y: "100%" }, rest: { y: "0%" }, rolled: { y: "-100%" } }}
          transition={transition}
        >
          {letter}
          <span className="absolute left-0 top-full w-full px-[0.01em] text-sky-500">
            {letter}
          </span>
        </motion.span>
      </span>
    </motion.span>
  );
}
