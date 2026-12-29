"use client";

import { useEffect, useState, type ReactNode } from "react";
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

/** Page loader: a calm crib mobile with moon, star, and cloud swaying gently. */
export function CribMobileLoader({
  label = "Loading",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex flex-col items-center justify-center gap-3 py-8 text-center", className)}
    >
      <svg
        viewBox="0 0 120 100"
        className="animate-mobile-sway h-24 w-28 text-button"
        fill="none"
        aria-hidden="true"
      >
        <line x1="60" y1="4" x2="60" y2="20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M22 24c14-6 62-6 76 0"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line x1="30" y1="22" x2="30" y2="48" stroke="var(--color-line-strong)" strokeWidth="2" />
        <line x1="60" y1="19" x2="60" y2="54" stroke="var(--color-line-strong)" strokeWidth="2" />
        <line x1="90" y1="22" x2="90" y2="44" stroke="var(--color-line-strong)" strokeWidth="2" />
        {/* Moon */}
        <path
          d="M34 51a9 9 0 1 0 4 14 7.5 7.5 0 1 1-4-14Z"
          fill="var(--color-accent)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Star */}
        <path
          d="M60 54l3.3 7.2 7.7.8-5.8 5.3 1.6 7.7-6.8-3.9-6.8 3.9 1.6-7.7-5.8-5.3 7.7-.8L60 54Z"
          fill="var(--color-category-butter)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Cloud */}
        <path
          d="M79 59h19a6.5 6.5 0 0 0 1-12.9 8.5 8.5 0 0 0-16.4-1.5A6.5 6.5 0 0 0 79 59Z"
          fill="var(--color-surface)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-ui font-medium text-ink-secondary">
        {label}
      </span>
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
