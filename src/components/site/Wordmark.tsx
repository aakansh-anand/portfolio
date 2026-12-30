"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Serif headline. Letters rise in one by one, roll over in turn on hover or
 * tap to spell `alt`, and drift apart as the page scrolls.
 */
export function Wordmark({ text, alt }: { text: string; alt: string }) {
  const { scrollY } = useScroll();
  const word = (letters: string, swapped: boolean) =>
    [...letters].map((letter, i) => (
      <Letter key={i} letter={letter} index={i} swapped={swapped} scrollY={scrollY} />
    ));

  return (
    <motion.h1
      aria-label={`${text} ${alt}`}
      className="relative w-fit cursor-default whitespace-nowrap font-serif text-8xl leading-none tracking-tight sm:text-9xl lg:text-[11rem]"
      initial="below"
      animate="rest"
      whileHover="rolled"
      whileTap="rolled"
    >
      {word(text, false)}
      <span className="absolute left-0 top-0 text-sky-500">{word(alt, true)}</span>
    </motion.h1>
  );
}

function Letter({
  letter,
  index,
  swapped,
  scrollY,
}: {
  letter: string;
  index: number;
  swapped: boolean;
  scrollY: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const y = useTransform(scrollY, [0, 300], [0, reduce ? 0 : -(index + 1) * 12]);
  const transition = { duration: 0.7, ease: EASE, delay: index * 0.045 };

  return (
    <motion.span aria-hidden className="inline-block align-top" style={{ y }}>
      {/* The mask: a letter shows only while it sits inside it */}
      <span className="block overflow-hidden px-[0.01em]">
        <motion.span
          className="block"
          variants={
            swapped
              ? { below: { y: "100%" }, rest: { y: "100%" }, rolled: { y: "0%" } }
              : { below: { y: "100%" }, rest: { y: "0%" }, rolled: { y: "-100%" } }
          }
          transition={transition}
        >
          {letter}
        </motion.span>
      </span>
    </motion.span>
  );
}
