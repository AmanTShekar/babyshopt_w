import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "surface" | "solid" | "outline" | "blush" | "butter";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  surface: "bg-surface text-ink border border-line",
  solid: "bg-button text-button-text border border-transparent",
  outline: "bg-surface-elevated text-ink border border-line-strong",
  blush: "bg-category-blush text-ink border border-line",
  butter: "bg-category-butter text-ink border border-line",
};

export function Badge({
  tone = "surface",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center rounded-full px-3.5 py-1 text-ui font-medium whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
