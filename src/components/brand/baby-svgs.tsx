import { cn } from "@/lib/cn";

/**
 * Unified one-line baby SVG illustration set for Little Nest.
 * Every mark shares the exact same rounded stroke weight (2px), linecaps,
 * and calm hue-265 palette. No mixed clip art or emoji.
 */

export function CloudLineSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 44"
      className={cn("h-9 w-24 text-line-strong/80", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 35h74a11 11 0 0 0 1.8-21.8A16 16 0 0 0 68 10a13 13 0 0 0-24 5.5A10 10 0 0 0 22 35Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarStitchSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5 text-accent", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function TinySparkleSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("h-3.5 w-3.5 text-night-muted/75", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 1.5l1.3 4.2 4.2 1.3-4.2 1.3L8 12.5 6.7 8.3 2.5 7l4.2-1.3L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StitchTagBadgeSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5 shrink-0 text-button", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 11V5.5A1.5 1.5 0 0 1 5.5 4H11l8.5 8.5a2 2 0 0 1 0 2.8l-4.2 4.2a2 2 0 0 1-2.8 0L4 11Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function BabyRattleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6 shrink-0 text-button", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="15.5" cy="8.5" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="14.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="17" cy="9.5" r="1" fill="currentColor" />
      <path
        d="M11.8 12.2l-6.4 6.4a2.1 2.1 0 0 1-3-3l6.4-6.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WashDropIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6 shrink-0 text-button", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3.5c3.5 4.8 6.5 8.1 6.5 11.4a6.5 6.5 0 0 1-13 0c0-3.3 3-6.6 6.5-11.4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 15.2a2.8 2.8 0 0 0 2.8 2.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GentleNeedleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6 shrink-0 text-button", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 19.5l13-13a2.5 2.5 0 0 1 3.5 3.5l-13 13-3.5-3.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.5c-1.5 1-2.5 2-1 2.8s4.5-.8 6-2.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

export function SoftRibbonBowSvg({
  className,
  stroke = "var(--color-night-text)",
  fill = "var(--color-accent)",
  knot = "var(--color-night-text)",
}: {
  className?: string;
  stroke?: string;
  fill?: string;
  knot?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 46"
      className={cn("h-12 w-28", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 22C46 8 22 8 20 22c-1 9.5 19 11.5 40 0Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M60 22C74 8 98 8 100 22c1 9.5-19 11.5-40 0Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M55 25L40 43M65 25l15 18"
        stroke={fill}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="22" r="5.5" fill={knot} />
    </svg>
  );
}

export function StitchedRulerLineSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 24"
      preserveAspectRatio="none"
      className={cn("h-5 w-full text-thread", className)}
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="12"
        x2="640"
        y2="12"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="7 6"
        strokeLinecap="round"
      />
      {Array.from({ length: 17 }).map((_, i) => (
        <line
          key={i}
          x1={i * 40}
          y1={i % 4 === 0 ? 4 : 8}
          x2={i * 40}
          y2={i % 4 === 0 ? 20 : 16}
          stroke="currentColor"
          strokeWidth={i % 4 === 0 ? "2" : "1.4"}
          strokeLinecap="round"
          opacity={i % 4 === 0 ? "0.9" : "0.55"}
        />
      ))}
    </svg>
  );
}

export function CornerStitchMarks({ className }: { className?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-3 left-3 h-4 w-4 rounded-tl-[6px] border-t-2 border-l-2 border-dashed border-thread/70",
          className,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-3 right-3 h-4 w-4 rounded-tr-[6px] border-t-2 border-r-2 border-dashed border-thread/70",
          className,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-3 left-3 h-4 w-4 rounded-bl-[6px] border-b-2 border-l-2 border-dashed border-thread/70",
          className,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-3 bottom-3 h-4 w-4 rounded-br-[6px] border-r-2 border-b-2 border-dashed border-thread/70",
          className,
        )}
      />
    </>
  );
}
