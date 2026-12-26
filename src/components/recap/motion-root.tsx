"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Turns movement off for people who ask their system for less of it. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
