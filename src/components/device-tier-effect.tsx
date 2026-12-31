"use client";

import { useEffect } from "react";
import { detectDeviceTier } from "@/lib/device-tier";

/**
 * Sets `data-perf="rich" | "balanced" | "lite"` on <html> once on mount.
 * On touch devices where Safari hides memory/network hints, runs a lightweight one-shot
 * 6-frame timing probe after idle and auto-steps down from "rich" to "balanced" if frames
 * drop below ~28fps (>36ms median), protecting battery and smoothness on older iPhones.
 */
export function DeviceTierEffect() {
  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;
    let cancelled = false;

    const apply = () => {
      const tier = detectDeviceTier();
      root.dataset.perf = tier;

      // Auto-fallback for devices (e.g. older iPhones) that hide memory/Save-Data hints
      if (
        tier === "rich" &&
        window.matchMedia("(pointer: coarse)").matches
      ) {
        const samples: number[] = [];
        let last = performance.now();
        const probe = (now: number) => {
          if (cancelled) return;
          samples.push(now - last);
          last = now;
          if (samples.length < 7) {
            rafId = requestAnimationFrame(probe);
            return;
          }
          const sorted = samples.slice(1).sort((a, b) => a - b);
          const median = sorted[Math.floor(sorted.length / 2)] ?? 16;
          if (median > 36 && root.dataset.perf === "rich") {
            root.dataset.perf = "balanced";
          }
        };
        rafId = requestAnimationFrame(probe);
      }
    };

    apply();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", apply);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", apply);
    };
  }, []);

  return null;
}
