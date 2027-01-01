import { ViewTransition, type ReactNode } from "react";

/**
 * Page-level React 19 <ViewTransition> wrapper (per Next.js 16 guide).
 * Placed inside each page.tsx so sibling/nested route swaps like
 * /shop <-> /shop/gifts and /shop/sleep <-> /shop/wear always trigger
 * smooth GPU-only liquid flow (no nesting with root template.tsx).
 */
export function LiquidRoute({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "liquid-forward",
        "nav-back": "liquid-back",
        default: "liquid-swap",
      }}
      exit={{
        "nav-forward": "liquid-forward",
        "nav-back": "liquid-back",
        default: "liquid-swap",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
