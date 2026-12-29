"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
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
import { springJelly, springLiquid } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

/**
 * Mobile-only iOS-glass bottom navigation bar (< lg only).
 * Uses 5 fixed equal columns and ONE persistent GPU translateX sliding pill so icons never jump
 * and the liquid pill glides smoothly from tab to tab (including Cart) and back.
 * Hidden on /checkout (quietest page) and /products/[slug] (has its own floating Add bar).
 */
export function MobileTabBar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { cartCount, basketBounceKey, wishlist, setCartOpen, cartOpen } = useShop();

  useEffect(() => {
    markNavHydrated();
  }, []);

  // Keep checkout distraction-free and avoid double floating bars on product detail pages
  if (
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/products/")
  ) {
    return null;
  }

  const tabs = [
    { id: "home", href: "/", label: "Home", icon: Home, active: pathname === "/" },
    {
      id: "shop",
      href: "/shop",
      label: "Shop",
      icon: Grid2x2,
      active: pathname === "/shop" || pathname.startsWith("/shop/"),
    },
    {
      id: "search",
      href: "/search",
      label: "Find",
      icon: Search,
      active: pathname === "/search",
    },
    {
      id: "wishlist",
      href: "/wishlist",
      label: "Saved",
      icon: Heart,
      active: pathname === "/wishlist",
    },
  ] as const;

  const pageTabIndex = tabs.findIndex((t) => t.active);
  const activeIndex = cartOpen ? 4 : pageTabIndex;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="ios-glass pointer-events-auto relative grid w-full max-w-[28rem] grid-cols-5 items-center rounded-full p-1.5 sm:max-w-[34rem]">
        {/* Single persistent GPU-only liquid glass pill — never unmounts or warps */}
        {activeIndex >= 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1.5 right-1.5 left-1.5"
          >
            <motion.span
              initial={false}
              animate={{ x: `${activeIndex * 100}%` }}
              transition={reduced ? { duration: 0 } : springLiquid}
              style={{ borderRadius: 9999 }}
              className="ios-glass-pill block h-full w-1/5 will-change-transform"
            />
          </div>
        )}

        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = activeIndex === idx;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              onClick={() => {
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
              aria-current={tab.active && !cartOpen ? "page" : undefined}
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
              {/* Show permanent 16px labels on tablets (sm+) without resizing tabs; ultra-clean icons on phones */}
              <span className="hidden sm:inline">{tab.label}</span>
            </Link>
          );
        })}

        {/* Cart drawer tab — shares the exact same sliding pill when open! */}
        <motion.button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
          aria-expanded={cartOpen}
          whileTap={reduced ? undefined : { scaleX: 1.08, scaleY: 0.92 }}
          transition={springJelly}
          className={cn(
            "tap-control relative z-10 flex min-h-12 min-w-11 cursor-pointer items-center justify-center gap-0.5 rounded-full px-0.5 text-ui font-semibold whitespace-nowrap transition-colors duration-200 sm:gap-1.5 sm:px-2",
            cartOpen ? "text-button-text" : "text-ink hover:text-button",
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
              cartOpen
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
    </nav>
  );
}
