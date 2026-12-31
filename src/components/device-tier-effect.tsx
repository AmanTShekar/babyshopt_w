"use client";

import { useEffect } from "react";
import { detectDeviceTier } from "@/lib/device-tier";

/**
 * Sets `data-perf="rich" | "balanced" | "lite"` on <html> once on mount
 * so CSS can scale blur and ambient loops to the device without hydration mismatch.
 */
export function DeviceTierEffect() {
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      root.dataset.perf = detectDeviceTier();
    };
    apply();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return null;
}
