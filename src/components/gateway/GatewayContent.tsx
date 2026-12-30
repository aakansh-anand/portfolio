"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { RiArrowRightLine } from "@remixicon/react";
import * as React from "react";
import { Eyebrow } from "@/components/site/Eyebrow";
import { DesignCanvas } from "@/components/gateway/DesignCanvas";
import { Greeting, GREETING_DURATION } from "@/components/gateway/Greeting";
import { WARP_NAVIGATE, WarpOverlay } from "@/components/gateway/WarpOverlay";
import { ModeToggle } from "@/components/mode-toggle";

export function GatewayContent() {
  const router = useRouter();
  const [isWarping, setIsWarping] = React.useState(false);

  const [isGreeting, setIsGreeting] = React.useState(false);

  const handleWarp = (e: React.MouseEvent) => {
    e.preventDefault();
    router.prefetch("/home");
    setIsWarping(true);
  };

  React.useEffect(() => {
    if (!isWarping) return;
    const greet = setTimeout(() => setIsGreeting(true), WARP_NAVIGATE);
    const leave = setTimeout(() => router.push("/home"), WARP_NAVIGATE + GREETING_DURATION);
    return () => {
      clearTimeout(greet);
      clearTimeout(leave);
    };
  }, [isWarping, router]);

  return (
    <div className="relative h-screen w-full bg-background flex flex-col items-center justify-center overflow-hidden font-sans transition-colors duration-500">
      {/* Mode Toggle */}
      <div className="fixed top-4 right-4 sm:top-8 sm:right-8 z-9999">
        <ModeToggle />
      </div>

      <div className="absolute inset-0 gateway-field pointer-events-none" />
      <div className="absolute inset-0 gateway-grain pointer-events-none opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]" />

      <DesignCanvas />

      <AnimatePresence>{isWarping && <WarpOverlay />}</AnimatePresence>
      {isGreeting && <Greeting onSkip={() => router.push("/home")} />}

      <motion.main
        animate={{
          scale: isWarping ? 0.9 : 1,
          opacity: isWarping ? 0 : 1,
        }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center gap-12 px-4"
      >
        <div className="flex flex-col items-center gap-4">
          <motion.h1
            initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.4, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl font-bold tracking-[0.2em] text-foreground uppercase text-center"
          >
            Aakansh <span className="text-muted-foreground/30">Anand</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.9, duration: 1.0 }}
          >
            <Eyebrow>Design focused developer</Eyebrow>
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="group relative"
        >
          <div className="absolute -inset-1 rounded-full bg-linear-to-r from-primary/20 to-primary/5 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          <button
            onClick={handleWarp}
            className="relative flex items-center gap-4 bg-foreground px-10 py-5 rounded-full text-background font-bold tracking-widest transition-all hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10">INITIALIZE JOURNEY</span>
            <RiArrowRightLine className="size-5 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-background/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </motion.div>

      </motion.main>

      <div className="absolute inset-0 pointer-events-none scanline z-50 opacity-[0.03] dark:opacity-20" />
    </div>
  );
}
