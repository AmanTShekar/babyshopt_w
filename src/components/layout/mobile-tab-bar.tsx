"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  Grid2x2,
  Heart,
  Home,
  Search,
  ShoppingBasket,
} from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { RollingNumber } from "@/components/motion/feedback";
import { markNavHydrated, setTabDirection } from "@/lib/tab-direction";
import { springJelly } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "home", href: "/", label: "Home", icon: Home },
  { id: "shop", href: "/shop", label: "Shop", icon: Grid2x2 },
  { id: "search", href: "/search", label: "Find", icon: Search },
  { id: "wishlist", href: "/wishlist", label: "Saved", icon: Heart },
] as const;

function getPageTabIndex(pathname: string): number {
  if (pathname === "/") return 0;
  if (pathname === "/shop" || pathname.startsWith("/shop/")) return 1;
  if (pathname === "/search") return 2;
  if (pathname === "/wishlist") return 3;
  return -1;
}

const PILL_SPRING = { stiffness: 320, damping: 24, mass: 0.78 };
const JELLY_SPRING = { stiffness: 420, damping: 16, mass: 0.68 };

/**
 * Mobile-only iOS-glass bottom navigation bar (< lg only).
 * 5 fixed equal slots so icons never jump. One persistent GPU pill glides smoothly
 * on tap AND supports live elastic jelly thumb-dragging across tabs (including Cart).
 * Hidden on /checkout (quietest page) and /products/[slug] (has its own floating Add bar).
 */
export function MobileTabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const { cartCount, basketBounceKey, wishlist, setCartOpen, cartOpen } = useShop();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slotWidthRef = useRef(0);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    lastX: number;
    dragging: boolean;
    targetIdx: number;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const [dragHoverIdx, setDragHoverIdx] = useState<number | null>(null);
  const [measured, setMeasured] = useState(false);

  const rawX = useMotionValue(0);
  const rawScaleX = useMotionValue(1);
  const rawScaleY = useMotionValue(1);

  const springX = useSpring(rawX, PILL_SPRING);
  const springScaleX = useSpring(rawScaleX, JELLY_SPRING);
  const springScaleY = useSpring(rawScaleY, JELLY_SPRING);

  const hidden =
    pathname.startsWith("/checkout") || pathname.startsWith("/products/");
  const pageTabIndex = getPageTabIndex(pathname);
  const restIndex = cartOpen ? 4 : pageTabIndex;
  const visualActiveIndex = dragHoverIdx !== null ? dragHoverIdx : restIndex;

  useEffect(() => {
    markNavHydrated();
  }, []);

  const syncPillToRest = useCallback(
    (jump: boolean) => {
      const el = trackRef.current;
      if (!el) return;
      const sw = el.clientWidth / 5;
      if (sw <= 0) return;
      slotWidthRef.current = sw;
      if (restIndex >= 0) {
        const target = restIndex * sw;
        if (jump || reduced) {
          rawX.jump(target);
          springX.jump(target);
        } else {
          rawX.set(target);
        }
      }
      setMeasured(true);
    },
    [rawX, springX, restIndex, reduced],
  );

  // Measure immediately before paint and re-measure on resize / orientation change
  useLayoutEffect(() => {
    if (hidden) return;
    syncPillToRest(!measured);
  }, [hidden, measured, syncPillToRest]);

  useEffect(() => {
    if (hidden) return;
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncPillToRest(true));
    ro.observe(el);
    return () => ro.disconnect();
  }, [hidden, syncPillToRest]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    slotWidthRef.current = el.clientWidth / 5;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      dragging: false,
      targetIdx: restIndex >= 0 ? restIndex : 0,
    };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const st = dragStateRef.current;
    const el = trackRef.current;
    if (!st || !el || e.pointerId !== st.pointerId) return;

    const dxTotal = e.clientX - st.startX;
    const dxStep = e.clientX - st.lastX;
    st.lastX = e.clientX;

    if (!st.dragging && Math.abs(dxTotal) > 6) {
      st.dragging = true;
      el.setPointerCapture(e.pointerId);
    }
    if (!st.dragging) return;

    const rect = el.getBoundingClientRect();
    const sw = rect.width / 5;
    const maxLeft = sw * 4;
    const desired = e.clientX - rect.left - sw / 2;

    // Soft rubber-band stretch past left/right ends + velocity-based jelly squash
    let clamped = desired;
    let stretchX = 1 + Math.min(0.16, Math.abs(dxStep) * 0.008);
    let squashY = 1 - Math.min(0.11, Math.abs(dxStep) * 0.005);

    if (desired < 0) {
      clamped = desired * 0.1;
      const pull = Math.min(1, Math.abs(desired) / (sw * 1.4));
      stretchX = Math.max(stretchX, 1 + pull * 0.14);
      squashY = Math.min(squashY, 1 - pull * 0.1);
    } else if (desired > maxLeft) {
      const over = desired - maxLeft;
      clamped = maxLeft + over * 0.1;
      const pull = Math.min(1, over / (sw * 1.4));
      stretchX = Math.max(stretchX, 1 + pull * 0.14);
      squashY = Math.min(squashY, 1 - pull * 0.1);
    }

    const nearest = Math.max(0, Math.min(4, Math.round(desired / sw)));
    st.targetIdx = nearest;
    setDragHoverIdx((prev) => (prev === nearest ? prev : nearest));

    if (reduced) {
      rawX.jump(nearest * sw);
      springX.jump(nearest * sw);
    } else {
      rawX.set(clamped);
      rawScaleX.set(stretchX);
      rawScaleY.set(squashY);
    }
  }

  function finishDrag(e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const st = dragStateRef.current;
    const el = trackRef.current;
    if (!st || e.pointerId !== st.pointerId) return;
    dragStateRef.current = null;

    if (st.dragging && el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }

    const wasDragging = st.dragging;
    const targetIdx = st.targetIdx;

    rawScaleX.set(1);
    rawScaleY.set(1);
    setDragHoverIdx(null);

    if (!wasDragging) return;

    suppressClickRef.current = true;
    requestAnimationFrame(() => {
      suppressClickRef.current = false;
    });

    const sw = slotWidthRef.current || (el ? el.clientWidth / 5 : 0);
    if (cancelled) {
      if (restIndex >= 0) rawX.set(restIndex * sw);
      return;
    }

    // Snap pill elastically to target slot and trigger matching navigation / drawer
    rawX.set(targetIdx * sw);

    if (targetIdx === 4) {
      setCartOpen(true);
      return;
    }

    const targetTab = tabs[targetIdx];
    if (targetTab && targetIdx !== pageTabIndex) {
      setTabDirection(
        pageTabIndex >= 0 ? (targetIdx > pageTabIndex ? 1 : -1) : 0,
      );
      if (cartOpen) setCartOpen(false);
      router.push(targetTab.href);
    } else if (cartOpen && targetIdx === pageTabIndex) {
      setCartOpen(false);
    }
  }

  if (hidden) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="ios-glass pointer-events-auto relative w-full max-w-[28rem] rounded-full p-1.5 select-none sm:max-w-[34rem]">
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          className="relative grid touch-pan-y grid-cols-5 items-center"
        >
          {/* Single persistent GPU-only elastic liquid pill — follows finger & springs cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <motion.span
              style={{
                x: reduced ? rawX : springX,
                scaleX: reduced ? 1 : springScaleX,
                scaleY: reduced ? 1 : springScaleY,
                borderRadius: 9999,
                opacity: visualActiveIndex >= 0 ? 1 : 0,
                transformOrigin: "center center",
              }}
              className={cn(
                "ios-glass-pill block h-full w-1/5 transition-opacity duration-150 will-change-transform",
                !measured && visualActiveIndex >= 0 && "hidden",
              )}
            />
          </div>

          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = visualActiveIndex === idx;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                prefetch={true}
                draggable={false}
                onClick={(e) => {
                  if (suppressClickRef.current) {
                    e.preventDefault();
                    return;
                  }
                  if (pageTabIndex >= 0 && idx !== pageTabIndex) {
                    setTabDirection(idx > pageTabIndex ? 1 : -1);
                  } else {
                    setTabDirection(0);
                  }
                }}
                aria-label={
                  tab.id === "wishlist" && wishlist.length > 0
                    ? `Saved wishlist, ${wishlist.length} items`
                    : tab.label
                }
                aria-current={pageTabIndex === idx && !cartOpen ? "page" : undefined}
                className={cn(
                  "tap-control relative z-10 flex min-h-12 min-w-11 items-center justify-center gap-1.5 rounded-full px-1 text-ui font-semibold whitespace-nowrap transition-colors duration-200 sm:px-2",
                  isActive ? "text-button-text" : "text-ink hover:text-button",
                )}
              >
                <span className="relative inline-flex items-center justify-center">
                  <Icon
                    className={cn(
                      "h-5 w-5 shrink-0",
                      tab.id === "wishlist" && "translate-y-[0.5px]",
                    )}
                    aria-hidden="true"
                    strokeWidth={2.1}
                  />
                  {tab.id === "wishlist" && wishlist.length > 0 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -top-0.5 -right-1 h-2.5 w-2.5 rounded-full bg-heart-blush ring-2",
                        isActive ? "ring-button" : "ring-surface-elevated",
                      )}
                    />
                  )}
                </span>
                <span className="hidden sm:inline">{tab.label}</span>
              </Link>
            );
          })}

          {/* Cart drawer tab — shares the exact same draggable jelly pill! */}
          <motion.button
            type="button"
            onClick={() => {
              if (suppressClickRef.current) return;
              setCartOpen(true);
            }}
            aria-label={`Open cart, ${cartCount} items`}
            aria-expanded={cartOpen}
            whileTap={reduced ? undefined : { scaleX: 1.08, scaleY: 0.92 }}
            transition={springJelly}
            className={cn(
              "tap-control relative z-10 flex min-h-12 min-w-11 cursor-pointer items-center justify-center gap-0.5 rounded-full px-0.5 text-ui font-semibold whitespace-nowrap transition-colors duration-200 sm:gap-1.5 sm:px-2",
              visualActiveIndex === 4
                ? "text-button-text"
                : "text-ink hover:text-button",
            )}
          >
            <span
              key={basketBounceKey}
              className={cn(
                "inline-flex",
                basketBounceKey > 0 && "animate-basket-bounce",
              )}
            >
              <ShoppingBasket
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
                strokeWidth={2.1}
              />
            </span>
            <span
              className={cn(
                "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-ui font-semibold tabular-nums transition-colors duration-200",
                visualActiveIndex === 4
                  ? "bg-button-text/22 text-button-text"
                  : cartCount > 0
                    ? "bg-button text-button-text"
                    : "bg-surface text-ink",
              )}
            >
              <RollingNumber value={cartCount} />
            </span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
