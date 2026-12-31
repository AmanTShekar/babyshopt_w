import { shopConfig } from "@/config/shop";
import { cn } from "@/lib/cn";

export type LogoVariant = "crescent" | "window" | "thread";

/**
 * Stitched moon logo mark options (one line style, hue 265).
 */
export function MoonLogoMark({
  variant = "crescent",
  inverted = false,
  className,
}: {
  variant?: LogoVariant;
  inverted?: boolean;
  className?: string;
}) {
  const stroke = inverted ? "var(--color-night-text)" : "var(--color-button-text)";
  const bg = inverted ? "var(--color-night-surface)" : "var(--color-button)";
  const dot = inverted ? "var(--color-accent)" : "#d5def7";

  if (variant === "window") {
    return (
      <svg
        viewBox="0 0 40 40"
        className={cn("h-10 w-10 shrink-0", className)}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 20C5 11.7 11.7 5 20 5s15 6.7 15 15v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V20Z"
          fill={bg}
        />
        <path
          d="M9 20c0-6.1 4.9-11 11-11s11 4.9 11 11v11H9V20Z"
          stroke={dot}
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
        />
        <path
          d="M22.5 14.5a6.5 6.5 0 1 0 3 10.2 5.4 5.4 0 1 1-3-10.2Z"
          fill={stroke}
        />
        <circle cx="25.5" cy="15.5" r="1.4" fill={dot} />
      </svg>
    );
  }

  if (variant === "thread") {
    return (
      <svg
        viewBox="0 0 40 40"
        className={cn("h-10 w-10 shrink-0", className)}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="18" fill={bg} />
        <path
          d="M11 26c4.5 5 14 4.5 17.5-2.5 1.8-3.6 1.2-7.8-1.5-10.8a8.5 8.5 0 1 1-11.2 12.2"
          stroke={stroke}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeDasharray="4 2.8"
        />
        <circle cx="26.5" cy="14" r="2" fill={dot} />
      </svg>
    );
  }

  /* Default Option 1: Crescent stitch inside plush rounded pillow */
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn(
        "h-10 w-10 shrink-0 rounded-[40%] shadow-[0_3px_8px_oklch(0.45_0.12_265/0.22)]",
        className,
      )}
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="16" fill={bg} />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="15"
        stroke="oklch(1 0 0 / 0.24)"
        strokeWidth="1.2"
      />
      <path
        d="M23.5 11.5a9.2 9.2 0 1 0 4 14.5 7.8 7.8 0 1 1-4-14.5Z"
        stroke={stroke}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="4 2.6"
      />
      <circle cx="27.2" cy="13.8" r="2" fill={dot} />
    </svg>
  );
}

export function BrandWordmark({
  variant = "crescent",
  inverted = false,
  compact = false,
  className,
}: {
  variant?: LogoVariant;
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const ink = inverted ? "text-night-text" : "text-ink";

  if (variant === "window") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <MoonLogoMark variant="window" inverted={inverted} />
        {!compact && (
          <span
            className={cn(
              "font-display text-lg font-medium tracking-[0.02em] leading-none whitespace-nowrap",
              ink,
            )}
          >
            little <span className="font-semibold">nest</span>
          </span>
        )}
      </span>
    );
  }

  if (variant === "thread") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <MoonLogoMark variant="thread" inverted={inverted} />
        {!compact && (
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-lg font-semibold tracking-[-0.02em] whitespace-nowrap",
                ink,
              )}
            >
              {shopConfig.name}
            </span>
            <span
              aria-hidden="true"
              className="mt-1 h-[2px] w-full"
              style={{
                backgroundImage: inverted
                  ? "repeating-linear-gradient(90deg,var(--color-accent) 0 4px,transparent 4px 8px)"
                  : "repeating-linear-gradient(90deg,var(--color-thread) 0 4px,transparent 4px 8px)",
              }}
            />
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <MoonLogoMark variant="crescent" inverted={inverted} />
      {!compact && (
        <span
          className={cn(
            "font-display text-lg font-medium tracking-[-0.015em] whitespace-nowrap",
            ink,
          )}
        >
          {shopConfig.name}
        </span>
      )}
    </span>
  );
}
