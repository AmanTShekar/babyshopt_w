import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps extends ComponentPropsWithoutRef<"button"> {
  selected?: boolean;
  tone?: "default" | "blush" | "butter";
}

const unselectedTone: Record<NonNullable<ChipProps["tone"]>, string> = {
  default: "bg-surface-elevated border-line text-ink hover:border-line-strong hover:bg-surface",
  blush: "bg-category-blush border-line text-ink hover:border-line-strong",
  butter: "bg-category-butter border-line text-ink hover:border-line-strong",
};

export function Chip({
  selected = false,
  tone = "default",
  type = "button",
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "tap-control inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 text-ui font-semibold whitespace-nowrap select-none",
        selected
          ? "border-button bg-button text-button-text shadow-tinted-soft"
          : unselectedTone[tone],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
