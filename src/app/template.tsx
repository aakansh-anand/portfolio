"use client";

import { motion } from "motion/react";

// Opacity only: a transform here would re-anchor every `fixed` child. No
// pathname key either, so the shared site header survives navigation.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      {children}
    </motion.div>
  );
}
