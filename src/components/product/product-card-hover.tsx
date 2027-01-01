"use client";

import { useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Keeps the primary product photo pure SSR HTML, and only downloads/mounts the
 * secondary hover-swap photo on pointer-fine hover/focus (zero hidden image
 * requests on mobile or desktop first load). Also prefetches the product route
 * on hover/focus/touch so ViewTransition shared photo morphs skip loading.tsx.
 */
export function ProductCardHoverFrame({
  hasSwap,
  secondarySrc,
  prefetchHref,
  sizes,
  primary,
  fallbackSecondary,
  className,
}: {
  hasSwap: boolean;
  secondarySrc?: string;
  prefetchHref?: string;
  sizes: string;
  primary: ReactNode;
  fallbackSecondary?: ReactNode;
  className?: string;
}) {
  const router = useRouter();
  const prefetchedRef = useRef(false);
  const [armed, setArmed] = useState(false);
  const [loaded, setLoaded] = useState(!secondarySrc);

  function prefetchOnce() {
    if (!prefetchHref || prefetchedRef.current) return;
    prefetchedRef.current = true;
    router.prefetch(prefetchHref);
  }

  function armHover() {
    prefetchOnce();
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
      onTouchStart={prefetchOnce}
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
