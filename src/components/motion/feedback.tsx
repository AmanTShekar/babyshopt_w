"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle } from "lucide-react";
import { formatPrice } from "@/lib/format";
import {
  springGlide,
  springJelly,
  transitionJellyPop,
  transitionReveal,
  transitionStandard,
} from "@/lib/motion-tokens";
import { useDelayedShow } from "./baby-loaders";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* 1. SkeletonHandoff (same size, skips skeleton if under 200ms)       */
/* ------------------------------------------------------------------ */

export function SkeletonHandoff({
  loading,
  skeleton,
  children,
  className,
}: {
  loading: boolean;
  skeleton: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const showSkeleton = useDelayedShow(loading);
  const reduced = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {showSkeleton ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : transitionStandard}
            aria-busy="true"
          >
            {skeleton}
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={reduced ? { opacity: 1 } : { opacity: 0.72 }}
            animate={{ opacity: 1 }}
            transition={reduced ? { duration: 0 } : transitionStandard}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. RollingPrice / NumberOdometer (tabular nums, single SR text)     */
/* ------------------------------------------------------------------ */

function RollingDigit({ char }: { char: string }) {
  const reduced = useReducedMotion();
  const isDigit = /\d/.test(char);

  if (!isDigit) {
    return <span>{char}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char}
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.45em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: "-0.45em" }}
          transition={reduced ? { duration: 0 } : springGlide}
          className="inline-block"
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function RollingNumber({
  value,
  formatted,
  className,
}: {
  value: number;
  formatted?: string;
  className?: string;
}) {
  const text = formatted ?? String(value);
  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(text).map((char, idx) => (
          <RollingDigit key={`${text.length - idx}`} char={char} />
        ))}
      </span>
    </span>
  );
}

export function RollingPrice({
  amount,
  className,
}: {
  amount: number;
  className?: string;
}) {
  return (
    <RollingNumber
      value={amount}
      formatted={formatPrice(amount)}
      className={className}
    />
  );
}

/* ------------------------------------------------------------------ */
/* 3. LiquidHeart (blush fill rises with gentle wave)                  */
/* ------------------------------------------------------------------ */

export interface LiquidHeartProps {
  saved: boolean;
  onToggle: () => void;
  productName: string;
  className?: string;
}

export function LiquidHeart({
  saved,
  onToggle,
  productName,
  className,
}: LiquidHeartProps) {
  const clipId = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${productName} from wishlist`
          : `Save ${productName} to wishlist`
      }
      className={cn(
        "tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated/95 text-ink shadow-tinted-soft backdrop-blur-sm hover:border-line-strong hover:bg-surface-elevated",
        className,
      )}
    >
      <motion.span
        whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
        animate={
          saved && !reduced
            ? { scaleX: [1, 1.24, 0.92, 1], scaleY: [1, 0.82, 1.12, 1] }
            : { scaleX: 1, scaleY: 1 }
        }
        transition={saved && !reduced ? transitionJellyPop : springJelly}
        className="inline-flex translate-y-[0.5px] items-center justify-center"
      >
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <defs>
            <clipPath id={clipId}>
              <path d="M14 23.4S4.4 17.6 4.4 10.6C4.4 7.3 6.9 4.9 9.9 4.9c1.8 0 3.3.9 4.1 2.3.8-1.4 2.3-2.3 4.1-2.3 3 0 5.5 2.4 5.5 5.7 0 7-9.6 12.8-9.6 12.8Z" />
            </clipPath>
          </defs>
          {/* Rising blush liquid inside heart clip */}
          <g clipPath={`url(#${clipId})`}>
            <motion.rect
              x="0"
              width="28"
              height="28"
              fill="var(--color-heart-blush)"
              initial={false}
              animate={{ y: saved ? 0 : 28 }}
              transition={reduced ? { duration: 0 } : { duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M0 4 Q7 0 14 4 T28 4 V10 H0 Z"
              fill="var(--color-category-blush)"
              opacity="0.7"
              initial={false}
              animate={{
                y: saved ? -8 : 26,
                x: saved ? [0, -5, 0] : 0,
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.52, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </g>
          {/* Crisp outline */}
          <path
            d="M14 23.4S4.4 17.6 4.4 10.6C4.4 7.3 6.9 4.9 9.9 4.9c1.8 0 3.3.9 4.1 2.3.8-1.4 2.3-2.3 4.1-2.3 3 0 5.5 2.4 5.5 5.7 0 7-9.6 12.8-9.6 12.8Z"
            fill="none"
            stroke={saved ? "var(--color-error)" : "currentColor"}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* 4. DeliveryMeter (show only if shop really offers free delivery)    */
/* ------------------------------------------------------------------ */

export function DeliveryMeter({
  subtotal,
  threshold,
  demoNote,
  className,
}: {
  subtotal: number;
  threshold: number;
  demoNote?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.max(0, Math.min(1, threshold > 0 ? subtotal / threshold : 0));

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-control)] border border-line bg-surface p-4",
        className,
      )}
    >
      <p className="text-ui font-semibold text-ink">
        {remaining > 0
          ? `Add ${formatPrice(remaining)} more for free delivery`
          : "Free delivery unlocked"}
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={threshold}
        aria-valuenow={Math.min(subtotal, threshold)}
        aria-label="Progress toward free delivery"
        className="h-2.5 w-full overflow-hidden rounded-full bg-line"
      >
        <motion.div
          className="h-full w-full origin-left rounded-full bg-button"
          initial={false}
          animate={{ scaleX: progress }}
          transition={reduced ? { duration: 0 } : springGlide}
        />
      </div>
      {demoNote && (
        <p className="text-ui text-ink-secondary">{demoNote}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. ErrorShake (2 small 6px shakes + accessible rose message)        */
/* ------------------------------------------------------------------ */

export function ErrorShake({
  error,
  errorKey = 0,
  id,
  children,
  className,
}: {
  error?: string;
  errorKey?: number;
  id?: string;
  children?: ReactNode;
  className?: string;
}) {
  const [shaking, setShaking] = useState(false);
  const prevKey = useRef(errorKey);

  useEffect(() => {
    if (error && (errorKey !== prevKey.current || errorKey > 0)) {
      prevKey.current = errorKey;
      const start = setTimeout(() => setShaking(true), 0);
      const timer = setTimeout(() => setShaking(false), 360);
      return () => {
        clearTimeout(start);
        clearTimeout(timer);
      };
    }
  }, [error, errorKey]);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {children && (
        <div className={cn(shaking && "animate-error-shake")}>{children}</div>
      )}
      {error && (
        <p
          id={id}
          role="alert"
          className="flex items-start gap-2 text-ui font-semibold text-error"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
            strokeWidth={2.2}
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. SuccessTick (draws once with soft stars, no confetti burst)      */
/* ------------------------------------------------------------------ */

export function SuccessTick({
  label = "Success",
  className,
}: {
  label?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative inline-flex h-20 w-20 items-center justify-center", className)}
    >
      {/* Three soft decorative stars */}
      {[
        { cx: 14, cy: 16, delay: 0.25 },
        { cx: 68, cy: 14, delay: 0.32 },
        { cx: 70, cy: 62, delay: 0.38 },
      ].map((star, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reduced
              ? { duration: 0 }
              : { delay: star.delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ left: star.cx - 5, top: star.cy - 5 }}
          className="absolute h-2.5 w-2.5 rounded-full bg-accent"
        />
      ))}

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-button text-button-text shadow-tinted">
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <motion.path
            d="M11 21l6 6 12-13"
            stroke="currentColor"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={reduced ? { duration: 0 } : transitionReveal}
          />
        </svg>
      </div>
    </div>
  );
}
