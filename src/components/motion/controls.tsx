"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, Lock } from "lucide-react";
import {
  motionDuration,
  springGlide,
  springLiquid,
  springPress,
  transitionQuick,
} from "@/lib/motion-tokens";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { BlocksButtonLoader, useDelayedShow } from "./baby-loaders";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* 1. ToggleSquash                                                     */
/* ------------------------------------------------------------------ */

export interface ToggleSquashProps {
  id: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  onLabel?: string;
  offLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function ToggleSquash({
  id,
  checked,
  onChange,
  label,
  description,
  onLabel = "On",
  offLabel = "Off",
  disabled = false,
  className,
}: ToggleSquashProps) {
  const reduced = useReducedMotion();
  const [stretching, setStretching] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleToggle() {
    if (disabled) return;
    if (!reduced) {
      setStretching(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setStretching(false), 160);
    }
    onChange(!checked);
  }

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-col gap-0.5">
        <label htmlFor={id} className="cursor-pointer text-ui font-semibold text-ink">
          {label}
        </label>
        {description && (
          <span className="text-ui text-ink-secondary">{description}</span>
        )}
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={handleToggle}
        className="tap-control inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-1 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="min-w-[2.2rem] text-right text-ui font-semibold text-ink-secondary">
          {checked ? onLabel : offLabel}
        </span>
        <span
          className={cn(
            "relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors duration-[var(--duration-tap)]",
            checked
              ? "border-button bg-button"
              : "border-line-strong bg-surface",
          )}
        >
          <motion.span
            layout
            transition={reduced ? { duration: 0 } : springPress}
            animate={
              reduced
                ? { scaleX: 1, scaleY: 1 }
                : stretching
                  ? { scaleX: 1.32, scaleY: 0.8 }
                  : { scaleX: 1, scaleY: 1 }
            }
            className={cn(
              "h-6 w-6 rounded-full shadow-tinted-soft",
              checked ? "ml-auto bg-button-text" : "bg-button",
            )}
          />
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. HoldToConfirm (900ms fill, never use on checkout)                */
/* ------------------------------------------------------------------ */

export interface HoldToConfirmProps {
  label: string;
  confirmingLabel?: string;
  doneLabel?: string;
  holdMs?: number;
  onConfirm: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  /** Plain confirm fallback for users who prefer tapping instead of holding. */
  plainFallbackLabel?: string;
  className?: string;
}

export function HoldToConfirm({
  label,
  confirmingLabel = "Keep holding...",
  doneLabel = "Done",
  holdMs = 900,
  onConfirm,
  variant = "outline",
  disabled = false,
  plainFallbackLabel,
  className,
}: HoldToConfirmProps) {
  const reduced = useReducedMotion();
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [fallbackArmed, setFallbackArmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function stopHold() {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }

  function finish() {
    stopHold();
    setDone(true);
    setFallbackArmed(false);
    onConfirm();
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setDone(false), 1800);
  }

  function beginHold() {
    if (disabled || done) return;
    if (reduced) {
      setHolding(true);
      setProgress(1);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(finish, holdMs);
      return;
    }
    setHolding(true);
    startRef.current = performance.now();
    const tick = (now: number) => {
      const pct = Math.min(1, (now - startRef.current) / holdMs);
      setProgress(pct);
      if (pct >= 1) {
        finish();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      beginHold();
    }
  }

  function handleKeyUp(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (reduced && holding && resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      stopHold();
    }
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-3", className)}>
      <button
        type="button"
        disabled={disabled}
        onPointerDown={(e: ReactPointerEvent<HTMLButtonElement>) => {
          if (e.button === 0) beginHold();
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onBlur={stopHold}
        aria-label={`${label}. Hold for ${Math.round(holdMs / 100) / 10} seconds to confirm.`}
        className={cn(
          buttonClasses({ variant, size: "md" }),
          "relative overflow-hidden select-none touch-none",
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left bg-button/18 transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          {done ? (
            <>
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{doneLabel}</span>
            </>
          ) : (
            <>
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{holding ? confirmingLabel : label}</span>
            </>
          )}
        </span>
      </button>

      {plainFallbackLabel && !done && (
        fallbackArmed ? (
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={finish}
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setFallbackArmed(false)}
              className={buttonClasses({ variant: "ghost", size: "sm" })}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setFallbackArmed(true)}
            className={buttonClasses({ variant: "ghost", size: "sm" })}
          >
            {plainFallbackLabel}
          </button>
        )
      )}

      <span className="sr-only" aria-live="polite">
        {done ? doneLabel : ""}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. MagneticButton (hero button only, <=6px, tap area stays still)  */
/* ------------------------------------------------------------------ */

export function MagneticButton({
  children,
  className,
  maxOffset = 6,
}: {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springGlide);
  const y = useSpring(rawY, springGlide);

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, dx)) * maxOffset);
    rawY.set(Math.max(-1, Math.min(1, dy)) * maxOffset);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("inline-flex", className)}
    >
      <motion.div style={reduced ? undefined : { x, y }}>
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. TabPillGlide (layoutId pill + arrow keys + scroll into view)     */
/* ------------------------------------------------------------------ */

export interface TabPillItem {
  id: string;
  label: string;
  tone?: "default" | "blush" | "butter";
}

export interface TabPillGlideProps {
  items: TabPillItem[];
  value: string;
  onChange: (id: string) => void;
  layoutId: string;
  ariaLabel: string;
  className?: string;
}

export function TabPillGlide({
  items,
  value,
  onChange,
  layoutId,
  ariaLabel,
  className,
}: TabPillGlideProps) {
  const reduced = useReducedMotion();
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const idx = items.findIndex((item) => item.id === value);
    const el = idx >= 0 ? btnRefs.current[idx] : null;
    if (el) {
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }
  }, [value, items, reduced]);

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + items.length) % items.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = items.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      onChange(items[nextIdx].id);
      btnRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "-mx-2 flex max-w-full gap-2 overflow-x-auto px-2 py-2.5",
        className,
      )}
    >
      {items.map((item, idx) => {
        const selected = item.id === value;
        const bgTone =
          item.tone === "blush"
            ? "bg-category-blush"
            : item.tone === "butter"
              ? "bg-category-butter"
              : "bg-surface-elevated";

        return (
          <button
            key={item.id}
            ref={(node) => {
              btnRefs.current[idx] = node;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "tap-control relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-line px-5 text-ui font-semibold whitespace-nowrap select-none",
              selected ? "border-transparent text-button-text" : `${bgTone} text-ink hover:border-line-strong`,
            )}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                transition={reduced ? { duration: 0 } : springLiquid}
                style={{ borderRadius: 9999 }}
                aria-hidden="true"
                className="absolute inset-0 bg-button shadow-tinted-soft"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. ProgressButton (fixed width, blocks double tap, real status)     */
/* ------------------------------------------------------------------ */

export type ProgressButtonStatus = "idle" | "loading" | "success" | "error";

export interface ProgressButtonProps {
  status: ProgressButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  icon?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  compact?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function ProgressButton({
  status,
  idleLabel,
  loadingLabel = "Working...",
  successLabel = "Done",
  errorLabel = "Try again",
  icon,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  compact = false,
  disabled = false,
  className,
  ariaLabel,
}: ProgressButtonProps) {
  const showLoader = useDelayedShow(status === "loading");
  const isBusy = status === "loading";

  return (
    <button
      type={type}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        buttonClasses({
          variant: status === "success" ? "secondary" : variant,
          size,
          fullWidth,
        }),
        compact ? "min-w-0" : "min-w-[10.5rem]",
        className,
      )}
    >
      <motion.span
        key={status}
        initial={{ opacity: 0.7, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transitionQuick}
        className="inline-flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          showLoader ? (
            <>
              <BlocksButtonLoader />
              <span>{loadingLabel}</span>
            </>
          ) : (
            <span>{idleLabel}</span>
          )
        ) : status === "success" ? (
          <>
            <Check
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
              strokeWidth={2.5}
            />
            <span>{successLabel}</span>
          </>
        ) : status === "error" ? (
          <span>{errorLabel}</span>
        ) : (
          <>
            {icon}
            <span>{idleLabel}</span>
          </>
        )}
      </motion.span>
    </button>
  );
}

export { motionDuration };
