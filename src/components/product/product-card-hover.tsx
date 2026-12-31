"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Keeps the primary product photo pure SSR HTML, and only downloads/mounts the
 * secondary hover-swap photo on pointer-fine hover/focus (zero hidden image
 * requests on mobile or desktop first load). Waits for decode/load before swapping
 * so there is never a blank flash.
 */
export function ProductCardHoverFrame({
  hasSwap,
  secondarySrc,
  sizes,
  primary,
  fallbackSecondary,
  className,
}: {
  hasSwap: boolean;
  secondarySrc?: string;
  sizes: string;
  primary: ReactNode;
  fallbackSecondary?: ReactNode;
  className?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [loaded, setLoaded] = useState(!secondarySrc);

  function armHover() {
    if (!hasSwap || armed) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    setArmed(true);
  }

  const swapReady = hasSwap && armed && loaded;

  return (
    <div
      onPointerEnter={armHover}
      onFocusCapture={armHover}
      className={cn("relative h-full w-full", className)}
    >
      <div
        className={cn(
          "product-card-image-primary absolute inset-0",
          swapReady && "product-card-image-primary-swap",
        )}
      >
        {primary}
      </div>

      {hasSwap && armed && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0",
            swapReady ? "product-card-image-secondary" : "opacity-0",
          )}
        >
          {secondarySrc ? (
            <Image
              src={secondarySrc}
              alt=""
              fill
              sizes={sizes}
              loading="eager"
              onLoad={() => setLoaded(true)}
              className="object-cover"
            />
          ) : (
            fallbackSecondary
          )}
        </div>
      )}
    </div>
  );
}
