"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { consumeTabDirection } from "@/lib/tab-direction";

/**
 * Lightweight GPU-only page-swap transition (transform + opacity only).
 * Slides side to side smoothly when switching between bottom tabs (Home, Shop, Find, Saved),
 * and uses a gentle upward fade for other routes. Zero hydration mismatch.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [dir] = useState<-1 | 0 | 1>(() => consumeTabDirection());

  if (reduced) {
    return <>{children}</>;
  }

  const initial =
    dir === 1
      ? { opacity: 0.85, x: 20 }
      : dir === -1
        ? { opacity: 0.85, x: -20 }
        : { opacity: 0.9, y: 8 };

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col overflow-x-clip will-change-[transform,opacity]"
    >
      {children}
    </motion.div>
  );
}
