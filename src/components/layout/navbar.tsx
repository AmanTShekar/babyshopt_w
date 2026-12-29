"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, Menu, ShoppingBasket, X } from "lucide-react";
import { shopConfig } from "@/config/shop";
import { categories } from "@/data/catalog";
import { useShop } from "@/components/shop-provider";
import { SearchExpand } from "@/components/motion/overlays";
import { RollingNumber } from "@/components/motion/feedback";
import { MoonLogoMark } from "@/components/brand/logo-marks";
import { springGlide, springJelly, transitionExitQuick } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

const primaryLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop/gifts", label: "Gifts" },
  { href: "/about", label: "About" },
];

const drawerExtraLinks = [
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Cart" },
  { href: "/track", label: "Track order" },
  { href: "/contact", label: "Contact" },
  { href: "/directions", label: "Brand directions" },
  { href: "/styleguide", label: "Style guide" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const { cartCount, basketBounceKey, wishlist, setCartOpen, cartTriggerRef } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    if (href === "/shop/gifts") return pathname === "/shop/gifts";
    if (href === "/shop") {
      return (pathname === "/shop" || pathname.startsWith("/shop/")) && pathname !== "/shop/gifts";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="sticky top-0 z-30 w-full px-3 pt-3 pb-1 sm:px-5">
        <div
          className={cn(
            "toy-pill mx-auto flex h-16 max-w-[66rem] items-center justify-between gap-2 rounded-full border px-2 transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-ui)] ease-[var(--ease-soft)] sm:px-3",
            scrolled
              ? "border-line-strong/80 bg-page/88 backdrop-blur-md"
              : "border-line bg-surface-elevated/95 backdrop-blur-sm",
          )}
        >
          {/* Left: Mobile menu + plush moon logo */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            <motion.button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
              transition={springJelly}
              className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-line lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
            </motion.button>

            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full pr-2"
            >
              <motion.span
                key={pathname}
                whileHover={reduced ? undefined : { rotate: -8, scale: 1.06 }}
                whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
                transition={springJelly}
                className="animate-moon-sway inline-flex"
              >
                <MoonLogoMark variant="crescent" />
              </motion.span>
              <span className="hidden font-display text-lg font-medium tracking-[-0.015em] whitespace-nowrap text-ink min-[380px]:inline">
                {shopConfig.name}
              </span>
            </Link>
          </div>

          {/* Center: Minimal 3-link pill rail with squishy gliding indicator */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full bg-surface/80 p-1 lg:flex"
          >
            {primaryLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "tap-control relative inline-flex min-h-11 items-center rounded-full px-5 text-ui font-semibold whitespace-nowrap transition-colors",
                    active ? "text-button-text" : "text-ink hover:text-button",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={reduced ? { duration: 0 } : springJelly}
                      aria-hidden="true"
                      className="toy-pill-dark absolute inset-0 rounded-full bg-button"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Quiet minimal Search, Wishlist dot/icon, Basket Cart */}
          <div className="flex shrink-0 items-center gap-1.5">
            <SearchExpand
              onSubmit={(query) => {
                router.push(`/search?q=${encodeURIComponent(query)}`);
              }}
            />

            <Link
              href="/wishlist"
              aria-current={isActive("/wishlist") ? "page" : undefined}
              aria-label={`Wishlist, ${wishlist.length} saved items`}
              className={cn(
                "tap-control relative hidden h-11 w-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface sm:inline-flex",
                isActive("/wishlist") && "border-button bg-surface text-button",
              )}
            >
              <Heart className="h-5 w-5 translate-y-[0.5px]" aria-hidden="true" strokeWidth={2.1} />
              {wishlist.length > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-heart-blush ring-2 ring-surface-elevated"
                />
              )}
            </Link>

            <motion.button
              ref={cartTriggerRef}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} items`}
              whileTap={reduced ? undefined : { scaleX: 1.09, scaleY: 0.9 }}
              transition={springJelly}
              className="tap-control toy-pill-dark relative inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-button px-3 text-ui font-semibold whitespace-nowrap text-button-text hover:bg-button-hover sm:px-4"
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
                aria-hidden="true"
                className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-button-text/22 px-1.5 text-ui font-semibold text-button-text"
              >
                <RollingNumber value={cartCount} />
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : transitionExitQuick}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[oklch(0.24_0.055_265/0.38)] backdrop-blur-[2px]"
            />

            <motion.nav
              aria-label="Mobile menu"
              initial={reduced ? { opacity: 0 } : { x: "-100%" }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: "-100%" }}
              transition={reduced ? { duration: 0.1 } : springGlide}
              className="relative z-10 flex h-full w-[min(21rem,86vw)] flex-col overflow-y-auto border-r border-line bg-surface-elevated p-5 shadow-tinted-lg"
            >
              <div className="mb-5 flex items-center justify-between gap-3 border-b-2 border-dashed border-line pb-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <MoonLogoMark variant="crescent" />
                  <span className="font-display text-lg font-medium text-ink">
                    {shopConfig.name}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-line"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {primaryLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "tap-control flex min-h-12 items-center rounded-full px-5 text-base font-semibold transition-colors",
                        active ? "bg-button text-button-text" : "text-ink hover:bg-surface",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <p className="mb-2 px-4 text-ui font-semibold text-ink-secondary">
                  Categories
                </p>
                <div className="flex flex-col gap-1">
                  {categories.map((cat) => {
                    const href = `/shop/${cat.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={cat.slug}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "tap-control flex min-h-11 items-center rounded-full px-4 text-ui font-medium",
                          active
                            ? "bg-surface text-button font-semibold"
                            : "text-ink hover:bg-surface",
                        )}
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <div className="flex flex-col gap-1">
                  {drawerExtraLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="tap-control flex min-h-11 items-center rounded-full px-4 text-ui font-medium text-ink hover:bg-surface"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
