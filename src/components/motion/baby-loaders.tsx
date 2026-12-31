"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LOADER_DELAY_MS } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

/** Show loaders only after 200ms so fast responses never flicker. */
export function useDelayedShow(active: boolean, delayMs = LOADER_DELAY_MS): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      const reset = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(reset);
    }
    const timer = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(timer);
  }, [active, delayMs]);

  return active && visible;
}

/**
 * Interactive looping crib mobile loader.
 * Charms bob & twinkle softly on GPU loops; tapping gives the mobile a playful jelly swing.
 */
export function CribMobileLoader({
  label = "Loading",
  className,
}: {
  label?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [nudgeKey, setNudgeKey] = useState(0);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex flex-col items-center justify-center gap-3 py-8 text-center", className)}
    >
      <motion.button
        type="button"
        onClick={() => setNudgeKey((k) => k + 1)}
        aria-label="Tap to gently swing the crib mobile"
        key={nudgeKey}
        initial={false}
        animate={
          nudgeKey > 0 && !reduced
            ? { rotate: [0, -14, 10, -5, 0], scaleX: [1, 1.05, 0.96, 1.02, 1] }
            : { rotate: 0, scaleX: 1 }
        }
        transition={{
          type: "tween",
          duration: 0.72,
          times: [0, 0.25, 0.55, 0.8, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "50% 8%" }}
        className="group relative flex h-28 w-32 cursor-pointer items-center justify-center rounded-full focus-visible:outline-[3px] focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[3px]"
      >
        <svg
          viewBox="0 0 128 108"
          className="animate-mobile-sway h-28 w-32 text-button"
          fill="none"
          aria-hidden="true"
        >
          {/* Ambient twinkling sparkles */}
          <g className="animate-star-twinkle">
            <path d="M18 32v6M15 35h6" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className="animate-star-twinkle" style={{ animationDelay: "-2.2s" }}>
            <path d="M110 28v6M107 31h6" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle
            cx="104"
            cy="84"
            r="2.4"
            fill="var(--color-accent)"
            className="animate-star-twinkle"
            style={{ animationDelay: "-1.3s" }}
          />

          {/* Top hanger & arched wooden rail */}
          <line x1="64" y1="4" x2="64" y2="20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M24 26c16-7 64-7 80 0"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Left charm: bobbing stitched crescent moon */}
          <g className="animate-mobile-bob-a">
            <line x1="34" y1="24" x2="34" y2="52" stroke="var(--color-line-strong)" strokeWidth="2" strokeDasharray="3 3" />
            <path
              d="M38 54a9.5 9.5 0 1 0 4.2 14.8 7.8 7.8 0 1 1-4.2-14.8Z"
              fill="var(--color-accent)"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>

          {/* Center charm: bobbing butter star */}
          <g className="animate-mobile-bob-b">
            <line x1="64" y1="21" x2="64" y2="56" stroke="var(--color-line-strong)" strokeWidth="2" strokeDasharray="3 3" />
            <path
              d="M64 56l3.4 7.4 7.9.8-6 5.4 1.7 7.9-7-4-7 4 1.7-7.9-6-5.4 7.9-.8L64 56Z"
              fill="var(--color-category-butter)"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>

          {/* Right charm: bobbing soft cloud */}
          <g className="animate-mobile-bob-c">
            <line x1="94" y1="24" x2="94" y2="48" stroke="var(--color-line-strong)" strokeWidth="2" strokeDasharray="3 3" />
            <path
              d="M83 63h20a6.6 6.6 0 0 0 1-13.1 8.8 8.8 0 0 0-17-1.5A6.6 6.6 0 0 0 83 63Z"
              fill="var(--color-surface)"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </motion.button>

      <div className="flex items-center gap-2 font-display text-ui font-medium text-ink-secondary">
        <span>{label.replace(/\.+$/, "")}</span>
        <span className="inline-flex items-end gap-1" aria-hidden="true">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="animate-block-hop inline-block h-1.5 w-1.5 rounded-full bg-button"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

/** Button loader: three small building blocks hopping in rhythm. */
export function BlocksButtonLoader({
  className,
}: {
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-end gap-1.5 h-5", className)}
      aria-hidden="true"
    >
      {[0, 140, 280].map((delay, idx) => (
        <span
          key={idx}
          className="animate-block-hop inline-block h-2.5 w-2.5 rounded-[3px] bg-current"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  );
}

/** Empty state illustration: gentle sleeping bear in brand hue with keep-shopping slot. */
export function SleepingBearEmpty({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated px-6 py-12 text-center",
        className,
      )}
    >
      <svg
        viewBox="0 0 160 110"
        className="animate-bear-breathe h-24 w-36 text-button"
        fill="none"
        aria-hidden="true"
      >
        {/* Pillow cloud */}
        <ellipse
          cx="80"
          cy="86"
          rx="58"
          ry="13"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
          strokeWidth="2.2"
        />
        {/* Bear ears */}
        <circle cx="57" cy="41" r="10" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.6" />
        <circle cx="103" cy="41" r="10" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.6" />
        {/* Bear body */}
        <path
          d="M44 82c0-17 16-30 36-30s36 13 36 30"
          fill="var(--color-surface)"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Bear head */}
        <circle cx="80" cy="54" r="24" fill="var(--color-surface-elevated)" stroke="currentColor" strokeWidth="2.6" />
        {/* Sleeping eyes */}
        <path d="M67 53c2.2 2.4 5.8 2.4 8 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M85 53c2.2 2.4 5.8 2.4 8 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        {/* Soft blush cheeks */}
        <ellipse cx="64" cy="61" rx="4.5" ry="2.6" fill="var(--color-category-blush)" />
        <ellipse cx="96" cy="61" rx="4.5" ry="2.6" fill="var(--color-category-blush)" />
        {/* Nose & calm smile */}
        <ellipse cx="80" cy="60" rx="3.8" ry="2.6" fill="currentColor" />
        <path d="M76 66c2 2 6 2 8 0" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        {/* Tiny z */}
        <path d="M118 28h10l-10 10h10" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M132 16h7l-7 7h7" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="flex max-w-[34rem] flex-col gap-2">
        <h2 className="font-display text-xl font-medium text-ink">{title}</h2>
        <p className="text-base text-ink-secondary">{description}</p>
      </div>

      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

/** Soft wavy section edge in one gentle line style. */
export function WavyDivider({
  topColor = "var(--color-page)",
  bottomColor = "var(--color-surface)",
  flip = false,
  className,
}: {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden leading-none", flip && "rotate-180", className)}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-12"
        fill="none"
      >
        <path
          d="M0 24C180 48 360 4 540 24C720 44 900 4 1080 26C1260 46 1380 18 1440 22V56H0V24Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
