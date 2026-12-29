"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Undo2, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import {
  springGlide,
  springJelly,
  transitionExitQuick,
} from "@/lib/motion-tokens";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Top floating toast pill (single notice, cute jelly pop, short stay) */
/* ------------------------------------------------------------------ */

export interface ToastItem {
  id: string;
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const active = toasts[0] ?? null;

  useEffect(() => {
    if (paused || !active) return;
    const timer = setTimeout(() => onDismiss(active.id), 2200);
    return () => clearTimeout(timer);
  }, [active, paused, onDismiss]);

  return (
    <div
      aria-live="polite"
      aria-relevant="additions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-none fixed inset-x-3 top-22 z-50 flex justify-center sm:inset-x-4"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {active && (
          <motion.div
            key={active.id}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: -18, scaleX: 0.84, scaleY: 0.82 }
            }
            animate={{ opacity: 1, y: 0, scaleX: 1, scaleY: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0.1 } }
                : {
                    opacity: 0,
                    y: -14,
                    scaleX: 0.9,
                    scaleY: 0.88,
                    transition: transitionExitQuick,
                  }
            }
            transition={reduced ? { duration: 0.1 } : springJelly}
            style={{ transformOrigin: "top center" }}
            className="pointer-events-auto flex max-w-[min(26rem,100%)] items-center gap-2 rounded-full border border-line-strong bg-surface-elevated/95 py-1.5 pr-1.5 pl-4 text-ink shadow-tinted-lg backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-button"
            />
            <span className="min-w-0 truncate text-ui font-semibold leading-snug">
              {active.message}
            </span>
            <div className="flex shrink-0 items-center gap-1">
              {active.onUndo && (
                <button
                  type="button"
                  onClick={() => {
                    active.onUndo?.();
                    onDismiss(active.id);
                  }}
                  className={cn(
                    buttonClasses({ variant: "secondary", size: "sm" }),
                    "min-h-11 px-3",
                  )}
                >
                  <Undo2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{active.undoLabel ?? "Undo"}</span>
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss notice"
                onClick={() => onDismiss(active.id)}
                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FlyToCartLayer (arcs small token toward cart icon in <550ms)        */
/* ------------------------------------------------------------------ */

export interface FlyToken {
  id: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  label: string;
}

export function FlyToCartLayer({
  token,
  onDone,
}: {
  token: FlyToken | null;
  onDone: () => void;
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!token) return;
    const timer = setTimeout(onDone, reduced ? 80 : 520);
    return () => clearTimeout(timer);
  }, [token, onDone, reduced]);

  if (!token || reduced) return null;

  const midX = (token.startX + token.targetX) / 2;
  const midY = Math.min(token.startY, token.targetY) - 68;

  return (
    <motion.div
      key={token.id}
      aria-hidden="true"
      initial={{
        x: token.startX - 18,
        y: token.startY - 18,
        scale: 1,
        opacity: 1,
      }}
      animate={{
        x: [token.startX - 18, midX - 18, token.targetX - 18],
        y: [token.startY - 18, midY - 18, token.targetY - 18],
        scale: [1, 1.08, 0.35],
        opacity: [1, 1, 0.25],
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[70] flex h-9 w-9 items-center justify-center rounded-full border-2 border-button bg-surface-elevated text-button shadow-tinted"
    >
      <Check className="h-4 w-4" strokeWidth={2.8} />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* ConfirmationCard (origin-aware pop after Add to cart)               */
/* ------------------------------------------------------------------ */

export interface ConfirmationCardData {
  name: string;
  price: number;
  ageLabel: string;
}

export function ConfirmationCard({
  item,
  onClose,
  onOpenCart,
  className,
}: {
  item: ConfirmationCardData | null;
  onClose: () => void;
  onOpenCart: () => void;
  className?: string;
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const timer = setTimeout(onClose, 3000);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.aside
          role="status"
          aria-live="polite"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.1 } }
              : { opacity: 0, scale: 0.95, y: -8, transition: transitionExitQuick }
          }
          transition={reduced ? { duration: 0.1 } : springGlide}
          style={{ transformOrigin: "top right" }}
          className={cn(
            "fixed top-22 right-4 z-40 w-[min(21rem,calc(100vw-2rem))] rounded-[var(--radius-card)] border border-line-strong bg-surface-elevated p-4 shadow-tinted-lg",
            className,
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-ui font-semibold text-button">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-button text-button-text">
                <Check className="h-4 w-4" aria-hidden="true" strokeWidth={2.8} />
              </span>
              <span>Added to cart</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close added notice"
              className="tap-control -m-1.5 inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-0.5">
            <p className="font-display text-base font-medium text-ink line-clamp-1">
              {item.name}
            </p>
            <p className="text-ui text-ink-secondary tabular-nums">
              {item.ageLabel} · {formatPrice(item.price)}
            </p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className={buttonClasses({ variant: "primary", size: "sm", fullWidth: true })}
            >
              View cart
            </button>
            <Link
              href="/checkout"
              onClick={onClose}
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              Checkout
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
