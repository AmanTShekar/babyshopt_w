"use client";

import { useEffect } from "react";
import { detectDeviceTier } from "@/lib/device-tier";

const SESSION_DOWNGRADE_KEY = "ln-perf-downgraded";

/**
 * Sets `data-perf="rich" | "balanced" | "lite"` on <html> for ALL devices:
 * - Strong specs stay at full "rich" quality (blur, clouds, ambient loops).
 * - Low specs / Save-Data / 2G / reduced-motion / reduced-transparency get "lite".
 * - Real scroll-time jank monitor: if a "rich" device actually drops below ~42fps
 *   (>24ms median frame time) while scrolling (e.g. iPhone 13 Safari hiding its 4GB RAM),
 *   it automatically steps down to "balanced" and remembers it for the session.
 */
export function DeviceTierEffect() {
  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;
    let scrollMeasured = false;
    let cancelled = false;

    const cleanupScroll = () => {
      window.removeEventListener("scroll", onFirstScroll);
    };

    const onFirstScroll = () => {
      if (scrollMeasured || cancelled || root.dataset.perf !== "rich") {
        cleanupScroll();
        return;
      }
      scrollMeasured = true;
      cleanupScroll();

      const samples: number[] = [];
      let last = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        samples.push(now - last);
        last = now;
        if (samples.length < 9) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        const sorted = samples.slice(1).sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)] ?? 16;
        if (median > 24 && root.dataset.perf === "rich") {
          root.dataset.perf = "balanced";
          try {
            window.sessionStorage.setItem(SESSION_DOWNGRADE_KEY, "1");
          } catch {
            // Ignore storage errors
          }
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const apply = () => {
      let tier = detectDeviceTier();
      if (tier === "rich") {
        try {
          if (window.sessionStorage.getItem(SESSION_DOWNGRADE_KEY) === "1") {
            tier = "balanced";
          }
        } catch {
          // Ignore storage errors
        }
      }
      root.dataset.perf = tier;

      cleanupScroll();
      scrollMeasured = false;
      if (tier === "rich") {
        window.addEventListener("scroll", onFirstScroll, { passive: true });
      }
    };

    apply();

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqTrans = window.matchMedia("(prefers-reduced-transparency: reduce)");
    mqMotion.addEventListener("change", apply);
    mqTrans.addEventListener("change", apply);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanupScroll();
      mqMotion.removeEventListener("change", apply);
      mqTrans.removeEventListener("change", apply);
    };
  }, []);

  return null;
}
