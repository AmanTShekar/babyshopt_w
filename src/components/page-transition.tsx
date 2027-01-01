"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { consumeRouteTransition, markRouteMounted } from "@/lib/tab-direction";
import { getActiveDeviceTier } from "@/lib/device-tier";

/**
 * Baby-cloud ambient accent rendered as a sibling beside <ViewTransition> in template.tsx
 * so native ViewTransitions snapshot only ONE clean page element with zero duplicate clouds.
 */
export function CloudSwapAccent() {
  const reduced = useReducedMotion();
  const [transition] = useState(() => consumeRouteTransition());
  const [tier] = useState(() => getActiveDeviceTier());
  const [showClouds, setShowClouds] = useState(
    () => transition.navigated && tier !== "lite",
  );

  useEffect(() => {
    markRouteMounted();
  }, []);

  if (reduced || tier === "lite" || !showClouds) {
    return null;
  }

  const { dir } = transition;
  const cloudFrom = dir === -1 ? "-18%" : "18%";
  const cloudTo = dir === -1 ? "118%" : "-118%";

  return (
    <AnimatePresence>
      {showClouds && (
        <m.div
          key="baby-cloud-pass"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.72, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.52, times: [0, 0.3, 1], ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => setShowClouds(false)}
          className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        >
          {/* Soft upper drifting baby cloud (layered SVG path, zero filter: drop-shadow) */}
          <m.svg
            viewBox="0 0 420 158"
            fill="none"
            initial={{ x: cloudFrom, y: -6, scale: 0.96 }}
            animate={{ x: cloudTo, y: 8, scale: 1.04 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[14svh] left-0 w-[min(26rem,82vw)]"
          >
            <path
              d="M72 134h268a44 44 0 0 0 6-87.6A66 66 0 0 0 218 32a52 52 0 0 0-92 22A40 40 0 0 0 72 134Z"
              fill="oklch(0.45 0.12 265 / 0.08)"
            />
            <path
              d="M72 126h268a44 44 0 0 0 6-87.6A66 66 0 0 0 218 24a52 52 0 0 0-92 22A40 40 0 0 0 72 126Z"
              fill="oklch(0.955 0.025 265 / 0.88)"
              stroke="oklch(0.76 0.065 265 / 0.68)"
              strokeWidth="2"
            />
            <circle cx="152" cy="68" r="3.5" fill="oklch(0.68 0.11 265 / 0.62)" />
            <circle cx="290" cy="82" r="2.8" fill="oklch(0.68 0.11 265 / 0.56)" />
          </m.svg>

          {/* Softer lower trailing cloud wisp */}
          <m.svg
            viewBox="0 0 360 124"
            fill="none"
            initial={{ x: dir === -1 ? "110%" : "-28%", y: 10 }}
            animate={{ x: dir === -1 ? "-110%" : "112%", y: -6 }}
            transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[16svh] left-0 w-[min(22rem,76vw)]"
          >
            <path
              d="M60 104h236a36 36 0 0 0 4-71.5A54 54 0 0 0 186 22a42 42 0 0 0-76 18A32 32 0 0 0 60 104Z"
              fill="oklch(0.94 0.032 265 / 0.82)"
              stroke="oklch(0.76 0.065 265 / 0.58)"
              strokeWidth="1.8"
            />
            <path
              d="M112 62v6M109 65h6M248 56v5M245.5 58.5h5"
              stroke="oklch(0.62 0.1 265 / 0.55)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </m.svg>
        </m.div>
      )}
    </AnimatePresence>
  );
}
