import type { CategoryTone, PlaceholderMotif } from "@/data/catalog";
import { cn } from "@/lib/cn";

export interface ProductPlaceholderProps {
  label: string;
  sublabel?: string;
  tone?: CategoryTone;
  motif?: PlaceholderMotif;
  variant?: "primary" | "secondary";
  className?: string;
}

const bgByTone: Record<CategoryTone, { primary: string; secondary: string }> = {
  default: {
    primary:
      "bg-[linear-gradient(160deg,oklch(0.965_0.018_265)_0%,oklch(0.935_0.032_265)_55%,oklch(0.915_0.042_265)_100%)]",
    secondary:
      "bg-[linear-gradient(160deg,oklch(0.925_0.036_265)_0%,oklch(0.95_0.025_265)_52%,oklch(0.968_0.016_265)_100%)]",
  },
  blush: {
    primary:
      "bg-[linear-gradient(160deg,oklch(0.968_0.02_12)_0%,oklch(0.948_0.03_12)_60%,oklch(0.935_0.028_265)_100%)]",
    secondary:
      "bg-[linear-gradient(160deg,oklch(0.94_0.026_265)_0%,oklch(0.955_0.026_12)_55%,oklch(0.97_0.018_12)_100%)]",
  },
  butter: {
    primary:
      "bg-[linear-gradient(160deg,oklch(0.976_0.032_92)_0%,oklch(0.958_0.042_92)_62%,oklch(0.948_0.024_265)_100%)]",
    secondary:
      "bg-[linear-gradient(160deg,oklch(0.946_0.024_265)_0%,oklch(0.962_0.036_92)_58%,oklch(0.978_0.028_92)_100%)]",
  },
};

export function MotifArtwork({
  motif,
  className,
}: {
  motif: PlaceholderMotif;
  className?: string;
}) {
  const cls = cn("h-24 w-24 text-[oklch(0.55_0.11_265)]", className);
  switch (motif) {
    case "blanket":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <rect x="22" y="26" width="76" height="68" rx="16" stroke="currentColor" strokeWidth="3" />
          <path d="M22 48c18 6 58-6 76 0M22 68c20-5 56 5 76 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <circle cx="84" cy="38" r="4" fill="currentColor" opacity="0.55" />
        </svg>
      );
    case "cap":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M28 70c0-19.9 14.3-36 32-36s32 16.1 32 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <rect x="22" y="68" width="76" height="14" rx="7" stroke="currentColor" strokeWidth="3" />
          <circle cx="60" cy="27" r="7" stroke="currentColor" strokeWidth="3" />
          <path d="M38 82v14M82 82v14" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "muslin":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M32 30h56c5 0 8 3 8 8v44c0 5-3 8-8 8H32c-5 0-8-3-8-8V38c0-5 3-8 8-8Z" stroke="currentColor" strokeWidth="3" />
          <path d="M44 30v60M60 30v60M76 30v60M24 48h72M24 72h72" stroke="currentColor" strokeWidth="1.8" opacity="0.45" />
        </svg>
      );
    case "romper":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M42 26h36l16 18-12 10-8-8v44H46V46l-8 8-12-10 16-18Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 26c3 8 25 8 28 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="60" cy="56" r="2.6" fill="currentColor" opacity="0.6" />
          <circle cx="60" cy="68" r="2.6" fill="currentColor" opacity="0.6" />
        </svg>
      );
    case "towel":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M60 22l28 24v46a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V46l28-24Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 46h56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          <circle cx="60" cy="36" r="3" fill="currentColor" opacity="0.55" />
        </svg>
      );
    case "booties":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M30 58V40a6 6 0 0 1 6-6h18v24l18 6a12 12 0 0 1-4 23H36a6 6 0 0 1-6-6V58Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 48h24" stroke="currentColor" strokeWidth="2.4" opacity="0.6" />
          <circle cx="80" cy="40" r="6" stroke="currentColor" strokeWidth="2.5" opacity="0.55" />
        </svg>
      );
    case "gift":
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <rect x="24" y="46" width="72" height="50" rx="10" stroke="currentColor" strokeWidth="3" />
          <path d="M20 46h80v14H20zM60 46v50" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M60 46c-8-14-24-12-22 0 2 0 14 0 22 0ZM60 46c8-14 24-12 22 0-2 0-14 0-22 0Z" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case "cloud":
    default:
      return (
        <svg viewBox="0 0 120 120" className={cls} fill="none" aria-hidden="true">
          <path d="M38 78h44a14 14 0 0 0 2.6-27.7A19 19 0 0 0 47.6 46a16 16 0 0 0-9.6 32Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="88" cy="30" r="4" fill="currentColor" opacity="0.55" />
          <path d="M31 35l2.2 5.2L38.4 42l-5.2 2.2L31 49.4l-2.2-5.2L23.6 42l5.2-1.8L31 35Z" fill="currentColor" opacity="0.55" />
        </svg>
      );
  }
}

export function ProductPlaceholder({
  label,
  sublabel = "4:5 brand placeholder",
  tone = "default",
  motif = "cloud",
  variant = "primary",
  className,
}: ProductPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3 px-5 py-6 text-center",
        bgByTone[tone][variant],
        className,
      )}
    >
      <MotifArtwork motif={motif} />
      <div className="flex flex-col items-center gap-1">
        <span className="font-display text-ui font-medium text-ink">
          {label}
        </span>
        <span className="text-ui text-ink-secondary">{sublabel}</span>
      </div>
    </div>
  );
}
