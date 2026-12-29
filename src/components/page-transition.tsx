"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Lightweight GPU-only page-swap transition (transform + opacity only).
 * Persistent Navbar, MobileTabBar, CartDrawer, and Footer stay mounted inside layout.tsx,
 * so only the changing route content animates — keeping CPU usage low on phones.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.9, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col will-change-[transform,opacity]"
    >
      {children}
    </motion.div>
  );
}
