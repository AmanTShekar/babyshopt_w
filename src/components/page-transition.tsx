"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { transitionStandard } from "@/lib/motion-tokens";

/**
 * Soft baby-calm page swap transition rendered via src/app/template.tsx.
 * Starts visibly readable (opacity 0.86) so SSR content never appears blank.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.86, y: 10, scale: 0.994 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={transitionStandard}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
