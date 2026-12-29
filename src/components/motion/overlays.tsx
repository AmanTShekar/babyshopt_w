"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  springGlide,
  springJelly,
  transitionExitQuick,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* 1. OriginMenu (grows from trigger, flips near edge, Esc returns)    */
/* ------------------------------------------------------------------ */

export interface OriginMenuOption {
  value: string;
  label: string;
}

export interface OriginMenuProps {
  label: string;
  value: string;
  options: OriginMenuOption[];
  onChange: (value: string) => void;
  align?: "left" | "right";
  className?: string;
}

export function OriginMenu({
  label,
  value,
  options,
  onChange,
  align = "right",
  className,
}: OriginMenuProps) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [resolvedAlign, setResolvedAlign] = useState<"left" | "right">(align);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();

  const selectedLabel = options.find((o) => o.value === value)?.label ?? label;

  function openMenu() {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      // Flip near screen edges so the menu stays inside the viewport
      if (align === "right" && rect.right < 240) setResolvedAlign("left");
      else if (align === "left" && window.innerWidth - rect.left < 240) setResolvedAlign("right");
      else setResolvedAlign(align);
    }
    setOpen(true);
  }

  function closeMenu(returnFocus = false) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        closeMenu(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        className="tap-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-4 text-ui font-semibold whitespace-nowrap text-ink hover:bg-surface"
      >
        <span className="text-ink-secondary font-medium">{label}:</span>
        <span>{selectedLabel}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-[var(--duration-tap)]",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id={menuId}
            role="listbox"
            aria-label={label}
            initial={
              reduced ? { opacity: 0 } : { opacity: 0, scaleX: 0.88, scaleY: 0.84, y: -4 }
            }
            animate={{ opacity: 1, scaleX: 1, scaleY: 1, y: 0 }}
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, scaleX: 0.94, scaleY: 0.92, y: -4, transition: transitionExitQuick }
            }
            transition={reduced ? { duration: 0.1 } : springJelly}
            style={{
              transformOrigin: resolvedAlign === "right" ? "top right" : "top left",
            }}
            className={cn(
              "absolute top-full z-40 mt-2 min-w-52 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-2 shadow-tinted-lg",
              resolvedAlign === "right" ? "right-0" : "left-0",
            )}
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(opt.value);
                    closeMenu(true);
                  }}
                  className={cn(
                    "tap-control flex w-full min-h-11 cursor-pointer items-center justify-between rounded-[var(--radius-control)] px-3.5 text-left text-ui font-medium whitespace-nowrap transition-colors",
                    active
                      ? "bg-button text-button-text font-semibold"
                      : "text-ink hover:bg-surface",
                  )}
                >
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. SearchExpand (icon widens into input, Esc closes, mobile wide)   */
/* ------------------------------------------------------------------ */

export interface SearchExpandProps {
  onSubmit: (query: string) => void;
  placeholder?: string;
  defaultValue?: string;
  className?: string;
}

export function SearchExpand({
  onSubmit,
  placeholder = "Search items...",
  defaultValue = "",
  className,
}: SearchExpandProps) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState(defaultValue);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (expanded) {
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [expanded]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setExpanded(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded]);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) {
      inputRef.current?.focus();
      return;
    }
    onSubmit(cleaned);
    setExpanded(false);
  }

  return (
    <div className={cn("relative flex items-center", className)}>
      <AnimatePresence initial={false}>
        {!expanded ? (
          <motion.button
            key="search-trigger"
            ref={triggerRef}
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Open search"
            initial={reduced ? { opacity: 1 } : { opacity: 0.75, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.06 } }}
            whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
            transition={reduced ? { duration: 0.08 } : springJelly}
            className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface"
          >
            <Search className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
          </motion.button>
        ) : (
          <motion.form
            key="search-bar"
            role="search"
            onSubmit={handleFormSubmit}
            initial={
              reduced
                ? { opacity: 1 }
                : { opacity: 0.85, scaleX: 0.62, scaleY: 0.9 }
            }
            animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scaleX: 0.7, scaleY: 0.92, transition: transitionExitQuick }
            }
            transition={reduced ? { duration: 0.08 } : springJelly}
            style={{ transformOrigin: "right center" }}
            className="fixed inset-x-3 top-2.5 z-50 flex items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-3 py-1 shadow-tinted-lg sm:static sm:inset-auto sm:w-64 sm:shadow-tinted-soft"
          >
            <Search
              className="h-5 w-5 shrink-0 text-ink-secondary"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              aria-label="Search products"
              className="min-h-10 w-full min-w-0 bg-transparent text-base text-ink placeholder:text-ink-secondary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => {
                setExpanded(false);
                triggerRef.current?.focus();
              }}
              className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. BottomSheet (mobile filters, swipe down + close + Esc)           */
/* ------------------------------------------------------------------ */

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
  triggerRef,
}: BottomSheetProps) {
  const reduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        triggerRef?.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, triggerRef]);

  function handleClose() {
    onClose();
    triggerRef?.current?.focus();
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : transitionExitQuick}
            onClick={handleClose}
            className="absolute inset-0 bg-[oklch(0.28_0.06_265/0.35)] backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { y: "100%" }}
            animate={reduced ? { opacity: 1 } : { y: 0 }}
            exit={reduced ? { opacity: 0 } : { y: "100%" }}
            transition={reduced ? { duration: 0.1 } : springGlide}
            drag={reduced ? false : "y"}
            dragConstraints={{ top: 0, bottom: 260 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 400) handleClose();
            }}
            className="relative z-10 flex max-h-[85svh] w-full max-w-xl flex-col rounded-t-[var(--radius-card)] border-t border-line bg-surface-elevated p-5 shadow-tinted-lg"
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line-strong"
            />
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
              <h2 id={titleId} className="font-display text-xl font-medium text-ink">
                {title}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label={`Close ${title}`}
                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-line"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto pb-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* 4. CardStack (3 photos fan out on hover or tap)                     */
/* ------------------------------------------------------------------ */

export interface StackCardItem {
  id: string;
  label: string;
  caption: string;
  tone: "default" | "blush" | "butter";
  imageSrc?: string;
  imageAlt?: string;
}

export function CardStack({
  items,
  className,
}: {
  items: [StackCardItem, StackCardItem, StackCardItem];
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [fanned, setFanned] = useState(false);

  const bgByTone = {
    default: "bg-[linear-gradient(155deg,oklch(0.97_0.015_265)_0%,oklch(0.93_0.036_265)_100%)]",
    blush: "bg-[linear-gradient(155deg,oklch(0.97_0.02_12)_0%,oklch(0.94_0.032_12)_100%)]",
    butter: "bg-[linear-gradient(155deg,oklch(0.98_0.032_92)_0%,oklch(0.95_0.044_92)_100%)]",
  };

  const transforms = [
    fanned ? { x: -34, y: 8, rotate: -9 } : { x: -9, y: 6, rotate: -3 },
    fanned ? { x: 34, y: 8, rotate: 9 } : { x: 9, y: 6, rotate: 3 },
    fanned ? { x: 0, y: -10, rotate: 0 } : { x: 0, y: 0, rotate: 0 },
  ];

  return (
    <button
      type="button"
      onClick={() => setFanned((v) => !v)}
      onMouseEnter={() => setFanned(true)}
      onMouseLeave={() => setFanned(false)}
      aria-expanded={fanned}
      aria-label={fanned ? "Stack gift set preview cards" : "Fan out gift set preview cards"}
      className={cn(
        "group relative mx-auto block h-72 w-[min(14rem,68vw)] cursor-pointer rounded-[var(--radius-card)] sm:h-[25rem] sm:w-[19rem]",
        className,
      )}
    >
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          animate={reduced ? { x: idx * 4 - 4, y: idx * 2, rotate: 0 } : transforms[idx]}
          transition={reduced ? { duration: 0 } : springJelly}
          style={{ zIndex: idx + 1 }}
          className={cn(
            "absolute inset-0 overflow-hidden rounded-[var(--radius-card)] border border-line-strong text-center shadow-tinted",
            bgByTone[item.tone],
          )}
        >
          {item.imageSrc ? (
            <div className="relative flex h-full w-full flex-col">
              <div className="relative min-h-0 flex-1 overflow-hidden">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.label}
                  fill
                  sizes="(max-width: 639px) 256px, 304px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-line bg-surface-elevated px-4 py-3 text-left">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-medium text-ink">
                    {item.label}
                  </p>
                  <p className="truncate text-ui text-ink-secondary">{item.caption}</p>
                </div>
                <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-ui font-semibold text-ink">
                  {idx + 1}/3
                </span>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-between p-6">
              <span className="self-start rounded-full border border-line bg-surface-elevated/90 px-3 py-1 text-ui font-semibold text-ink">
                {idx + 1} of 3
              </span>
              <div className="flex flex-col items-center gap-2">
                <p className="font-display text-lg font-medium text-ink">{item.label}</p>
                <p className="text-ui text-ink-secondary">{item.caption}</p>
              </div>
              <span className="text-ui font-semibold text-ink-secondary">
                {idx === 2 ? (fanned ? "Tap to stack" : "Tap or hover to fan") : "Included"}
              </span>
            </div>
          )}
        </motion.div>
      ))}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* 5. ZoomGallery (lightweight product photo lightbox + zoom)          */
/* ------------------------------------------------------------------ */

export interface GallerySlide {
  src?: string;
  alt: string;
  label: string;
  content: ReactNode;
}

export function ZoomGallery({
  open,
  slides,
  index,
  onIndexChange,
  onClose,
}: {
  open: boolean;
  slides: GallerySlide[];
  index: number;
  onIndexChange: (next: number) => void;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setZoomed(false);
        onIndexChange((index + 1) % slides.length);
      }
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        onIndexChange((index - 1 + slides.length) % slides.length);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, index, slides.length, onIndexChange, onClose]);

  const current = slides[index];

  return (
    <AnimatePresence>
      {open && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product photo gallery"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[oklch(0.985_0.008_265/0.96)] p-4 backdrop-blur-md sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-ui font-medium text-ink">
              {index + 1} of {slides.length} · {current.label}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface"
              >
                {zoomed ? (
                  <ZoomOut className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ZoomIn className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden py-4">
            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                onIndexChange((index - 1 + slides.length) % slides.length);
              }}
              aria-label="Previous photo"
              className="tap-control absolute left-2 z-10 inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated/95 text-ink shadow-tinted-soft hover:bg-surface"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={index}
              initial={reduced ? { opacity: 1 } : { opacity: 0.6, scale: 0.94 }}
              animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
              transition={reduced ? { duration: 0 } : springGlide}
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-[4/5] h-[min(68svh,640px)] max-w-[82vw] cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] border border-line shadow-tinted"
            >
              {current.src ? (
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              ) : (
                current.content
              )}
            </motion.div>

            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                onIndexChange((index + 1) % slides.length);
              }}
              aria-label="Next photo"
              className="tap-control absolute right-2 z-10 inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated/95 text-ink shadow-tinted-soft hover:bg-surface"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-ui text-ink-secondary">
            Tap photo or use the zoom icon. Press Esc to close.
          </p>
        </div>
      )}
    </AnimatePresence>
  );
}
