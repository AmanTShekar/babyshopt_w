"use client";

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
import { springJelly } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

/**
 * Mobile-only iOS-glass bottom navigation bar (< lg only).
 * Hidden on /checkout (quietest page) and /products/[slug] (has its own sticky Add bar).
 * Keeps every label >= 16px when shown, and every tap target >= 44px.
 */
export function MobileTabBar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { cartCount, basketBounceKey, wishlist, setCartOpen, cartOpen } = useShop();

  // Keep checkout distraction-free and avoid double sticky bars on product detail pages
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

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="ios-glass pointer-events-auto flex w-full max-w-[28rem] items-center justify-between gap-1 rounded-full p-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.active && !cartOpen;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-label={
                tab.id === "wishlist" && wishlist.length > 0
                  ? `Saved wishlist, ${wishlist.length} items`
                  : tab.label
              }
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "tap-control relative flex min-h-12 min-w-11 items-center justify-center gap-1.5 rounded-full text-ui font-semibold whitespace-nowrap transition-colors",
                isActive
                  ? "flex-1 px-2 text-button-text min-[380px]:flex-[1.65] min-[380px]:px-3.5"
                  : "flex-1 px-2 text-ink hover:text-button",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-tab-glass"
                  transition={reduced ? { duration: 0 } : springJelly}
                  aria-hidden="true"
                  className="ios-glass-pill absolute inset-0 rounded-full"
                />
              )}
              <span className="relative z-10 inline-flex items-center justify-center">
                <Icon
                  className={cn("h-5 w-5 shrink-0", tab.id === "wishlist" && "translate-y-[0.5px]")}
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
              {/* Show 16px text on active tab cleanly on >=380px phones; keep icons ultra clean on 320px */}
              {isActive && (
                <span className="relative z-10 hidden min-[380px]:inline">
                  {tab.label}
                </span>
              )}
            </Link>
          );
        })}

        {/* Cart drawer tab (always 1 tap away on mobile!) */}
        <motion.button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
          whileTap={reduced ? undefined : { scaleX: 1.09, scaleY: 0.9 }}
          transition={springJelly}
          className={cn(
            "tap-control relative flex min-h-12 min-w-12 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-ui font-semibold whitespace-nowrap transition-colors",
            cartOpen
              ? "ios-glass-pill text-button-text"
              : cartCount > 0
                ? "bg-button text-button-text"
                : "bg-surface text-ink hover:bg-line",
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
          <span className="tabular-nums">
            <RollingNumber value={cartCount} />
          </span>
        </motion.button>
      </div>
    </nav>
  );
}
