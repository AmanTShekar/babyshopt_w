"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Heart, Menu, Search, ShoppingBasket, X } from "lucide-react";
import { shopConfig } from "@/config/shop";
import { categories } from "@/data/catalog";
import { useShop } from "@/components/shop-provider";
import { RollingNumber } from "@/components/motion/feedback";
import { MoonLogoMark } from "@/components/brand/logo-marks";
import { setTabDirection } from "@/lib/tab-direction";
import { useIsLiteTier } from "@/lib/device-tier";
import {
  springJelly,
  springLiquid,
  transitionExitQuick,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

const primaryLinks = [
  { href: "/", label: "Home" },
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
  const isLite = useIsLiteTier();
  const { cartCount, basketBounceKey, wishlist, setCartOpen, cartTriggerRef } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navQuery, setNavQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const desktopInputRef = useRef<HTMLInputElement | null>(null);
  const mobileInputRef = useRef<HTMLInputElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const navRailRef = useRef<HTMLElement | null>(null);
  const navPillRef = useRef<HTMLSpanElement | null>(null);
  const navLinkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const navPillReadyRef = useRef(false);
  const searchBlurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const searchExpanded = searchFocused || navQuery.length > 0;
  const liquidTransition = reduced ? { duration: 0 } : springLiquid;

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    if (href === "/shop/gifts") return pathname === "/shop/gifts";
    if (href === "/shop") {
      return (
        pathname === "/shop" ||
        (pathname.startsWith("/shop/") && pathname !== "/shop/gifts") ||
        pathname.startsWith("/products/")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const activeNavIdx = primaryLinks.findIndex((item) => isActive(item.href));

  // Update the single sliding pill strictly via DOM refs (horizontal translate3d only, zero re-renders, zero vertical dip)
  const syncDesktopPill = useCallback(
    (animate: boolean) => {
      const rail = navRailRef.current;
      const pill = navPillRef.current;
      if (!rail || !pill) return;
      if (activeNavIdx < 0) {
        pill.style.opacity = "0";
        delete rail.dataset.pillReady;
        navPillReadyRef.current = false;
        return;
      }
      const el = navLinkRefs.current[activeNavIdx];
      if (!el || el.offsetWidth === 0) return;
      const shouldAnimate = animate && navPillReadyRef.current && !reduced;
      pill.style.transition = shouldAnimate
        ? "transform 340ms cubic-bezier(0.34, 1.24, 0.64, 1), width 300ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
      pill.style.opacity = "1";
      rail.dataset.pillReady = "1";
      navPillReadyRef.current = true;
    },
    [activeNavIdx, reduced],
  );

  useLayoutEffect(() => {
    syncDesktopPill(true);
  }, [activeNavIdx, searchExpanded, syncDesktopPill]);

  useEffect(() => {
    const rail = navRailRef.current;
    if (!rail || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncDesktopPill(false));
    ro.observe(rail);
    return () => ro.disconnect();
  }, [syncDesktopPill]);

  // On routes where MobileTabBar hides (checkout & product detail), keep Cart visible top-right on phones
  const hideBottomBar =
    pathname.startsWith("/checkout") || pathname.startsWith("/products/");

  useEffect(() => {
    return () => {
      if (searchBlurTimerRef.current) clearTimeout(searchBlurTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const frame = requestAnimationFrame(() => mobileInputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileSearchOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileSearchOpen]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = navQuery.trim();
    if (!cleaned) {
      if (window.innerWidth < 1024) {
        mobileInputRef.current?.focus();
      } else {
        desktopInputRef.current?.focus();
      }
      return;
    }
    setMobileSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(cleaned)}`, {
      transitionTypes: ["nav-forward"],
    });
  }

  function closeMobileSearch() {
    setMobileSearchOpen(false);
    mobileTriggerRef.current?.focus();
  }

  function handleDesktopSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      if (searchBlurTimerRef.current) clearTimeout(searchBlurTimerRef.current);
      setSearchFocused(false);
      desktopInputRef.current?.blur();
    }
  }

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

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className="sticky top-0 z-30 w-full px-3 pt-2 pb-1 sm:px-5 lg:pt-3"
      >
        <div
          className={cn(
            "ios-glass relative mx-auto flex h-14 max-w-[72rem] items-center justify-between gap-1.5 rounded-full px-1.5 transition-[background-color,border-color] duration-[var(--duration-ui)] ease-[var(--ease-soft)] sm:h-16 sm:gap-2.5 sm:px-3",
            scrolled && "border-line-strong/80",
          )}
        >
          {/* Left: Mobile menu + plush moon logo */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            <m.button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
              transition={springJelly}
              className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
            </m.button>

            <Link
              href="/"
              prefetch={isLite || pathname === "/" ? false : undefined}
              transitionTypes={pathname !== "/" ? ["nav-back"] : undefined}
              aria-current={pathname === "/" ? "page" : undefined}
              className="group absolute left-1/2 inline-flex min-h-11 shrink-0 -translate-x-1/2 items-center gap-1.5 rounded-full px-1.5 sm:gap-2.5 lg:static lg:translate-x-0 lg:px-0 lg:pr-1.5"
            >
              <m.span
                whileHover={reduced ? undefined : { rotate: -8, scale: 1.06 }}
                whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
                transition={springJelly}
                className="animate-moon-sway inline-flex"
              >
                <MoonLogoMark variant="crescent" className="h-9 w-9 sm:h-10 sm:w-10" />
              </m.span>
              <span
                className={cn(
                  "font-display text-lg font-medium tracking-[-0.015em] whitespace-nowrap text-ink",
                  hideBottomBar && "hidden min-[410px]:inline",
                )}
              >
                {shopConfig.name}
              </span>
            </Link>
          </div>

          {/* Center: Minimal desktop 4-link pill rail (Home, Shop, Gifts, About) with horizontal-only GPU glide */}
          <nav
            ref={navRailRef}
            aria-label="Main navigation"
            className={cn(
              "relative hidden items-center gap-0.5 rounded-full bg-surface/85 p-1 transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-soft)] lg:flex xl:gap-1",
              searchExpanded && "gap-0.5 opacity-88",
            )}
          >
            <span
              ref={navPillRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="ios-glass-pill pointer-events-none absolute top-1 bottom-1 left-0 rounded-full will-change-transform"
            />
            {primaryLinks.map((link, idx) => {
              const active = idx === activeNavIdx;
              return (
                <Link
                  key={link.href}
                  ref={(node) => {
                    navLinkRefs.current[idx] = node;
                  }}
                  href={link.href}
                  prefetch={isLite || active ? false : undefined}
                  transitionTypes={
                    activeNavIdx >= 0 && idx !== activeNavIdx
                      ? [idx > activeNavIdx ? "nav-forward" : "nav-back"]
                      : undefined
                  }
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    if (activeNavIdx >= 0 && idx !== activeNavIdx) {
                      setTabDirection(idx > activeNavIdx ? 1 : -1);
                    } else {
                      setTabDirection(0);
                    }
                  }}
                  className={cn(
                    "tap-control relative z-10 inline-flex min-h-11 items-center rounded-full text-ui font-semibold whitespace-nowrap transition-colors",
                    searchExpanded ? "px-3 xl:px-4" : "px-3.5 xl:px-5",
                    active ? "ios-glass-pill ios-glass-pill-static text-button-text" : "text-ink hover:text-button",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Mobile search icon (drops bar from right on tap) + Desktop always-visible expanding search + Wishlist + Cart */}
          <div className="flex shrink-0 items-center gap-1.5">
            <m.button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileSearchOpen(true)}
              aria-label="Open search"
              aria-expanded={mobileSearchOpen}
              whileTap={reduced ? undefined : { scaleX: 1.12, scaleY: 0.88 }}
              transition={springJelly}
              className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface lg:hidden"
            >
              <Search className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
            </m.button>

            <form
              role="search"
              onSubmit={handleSearchSubmit}
              onClick={() => desktopInputRef.current?.focus()}
              className={cn(
                "hidden min-h-11 cursor-text items-center overflow-hidden rounded-full border bg-surface-elevated px-1 transition-[width,border-color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-soft)] focus-within:border-button focus-within:outline-[3px] focus-within:outline-[var(--focus-ring-color)] focus-within:outline-offset-[3px] lg:flex",
                searchExpanded
                  ? "w-60 border-button/70 shadow-tinted-soft xl:w-80"
                  : "w-44 border-line xl:w-52",
              )}
            >
              <button
                type="submit"
                aria-label="Search products"
                onClick={(e) => {
                  if (!navQuery.trim()) {
                    e.preventDefault();
                    desktopInputRef.current?.focus();
                  }
                }}
                className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-button hover:bg-surface"
              >
                <Search className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
              </button>
              <input
                ref={desktopInputRef}
                type="search"
                value={navQuery}
                onFocus={() => {
                  if (searchBlurTimerRef.current) clearTimeout(searchBlurTimerRef.current);
                  setSearchFocused(true);
                }}
                onBlur={() => {
                  if (searchBlurTimerRef.current) clearTimeout(searchBlurTimerRef.current);
                  // Keep nav targets steady through mousedown -> click when switching straight to a link
                  searchBlurTimerRef.current = setTimeout(() => setSearchFocused(false), 160);
                }}
                onKeyDown={handleDesktopSearchKeyDown}
                onChange={(e) => setNavQuery(e.target.value)}
                placeholder={
                  searchExpanded ? "Search blankets, caps, gifts..." : "Search items..."
                }
                aria-label="Search items"
                className="min-h-10 w-full min-w-0 bg-transparent pr-2 text-ui text-ink placeholder:text-ink-secondary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <AnimatePresence initial={false}>
                {navQuery.length > 0 && (
                  <m.button
                    key="desktop-clear"
                    type="button"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.14 }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setNavQuery("");
                      desktopInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" strokeWidth={2.2} />
                  </m.button>
                )}
              </AnimatePresence>
            </form>

            <Link
              href="/wishlist"
              prefetch={isLite || isActive("/wishlist") ? false : undefined}
              aria-current={isActive("/wishlist") ? "page" : undefined}
              aria-label={`Wishlist, ${wishlist.length} saved items`}
              className={cn(
                "tap-control relative hidden h-11 w-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:bg-surface lg:inline-flex",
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

            <m.button
              ref={cartTriggerRef}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} items`}
              whileTap={reduced ? undefined : { scaleX: 1.09, scaleY: 0.9 }}
              transition={springJelly}
              className={cn(
                "tap-control ios-glass-pill relative min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-ui font-semibold whitespace-nowrap text-button-text hover:bg-button-hover sm:gap-2 sm:px-4",
                hideBottomBar ? "inline-flex" : "hidden lg:inline-flex",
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
                aria-hidden="true"
                className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-button-text/22 px-1.5 text-ui font-semibold text-button-text"
              >
                <RollingNumber value={cartCount} />
              </span>
            </m.button>
          </div>
        </div>

        {/* Mobile & tablet drop-from-right frosted search overlay (never on desktop) */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <m.form
              key="mobile-search-drop"
              role="search"
              onSubmit={handleSearchSubmit}
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scaleX: 0.28, scaleY: 0.82, x: 10, y: -4 }
              }
              animate={{ opacity: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scaleX: 0.32,
                      scaleY: 0.82,
                      x: 10,
                      y: -4,
                      transition: transitionExitQuick,
                    }
              }
              transition={liquidTransition}
              style={{ transformOrigin: "top right", borderRadius: 9999 }}
              className="absolute inset-x-3 top-2 z-40 mx-auto flex h-14 max-w-[70rem] items-center gap-1 border border-button/70 bg-surface-elevated px-1.5 shadow-tinted-lg focus-within:border-button focus-within:outline-[3px] focus-within:outline-[var(--focus-ring-color)] focus-within:outline-offset-[3px] sm:inset-x-5 sm:h-16 sm:px-2.5 lg:hidden"
            >
              <button
                type="submit"
                aria-label="Search products"
                className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-button hover:bg-surface"
              >
                <Search className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
              </button>
              <input
                ref={mobileInputRef}
                type="search"
                value={navQuery}
                onChange={(e) => setNavQuery(e.target.value)}
                placeholder="Search blankets, caps, gifts..."
                aria-label="Search blankets, caps, gifts"
                className="min-h-11 w-full min-w-0 bg-transparent pr-1 text-ui text-ink placeholder:text-ink-secondary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                type="button"
                onClick={closeMobileSearch}
                aria-label="Close search"
                className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-line"
              >
                <X className="h-5 w-5" aria-hidden="true" strokeWidth={2.1} />
              </button>
            </m.form>
          )}
        </AnimatePresence>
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
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : transitionExitQuick}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[oklch(0.24_0.055_265/0.38)] backdrop-blur-[2px]"
            />

            <m.nav
              aria-label="Mobile menu"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78, x: -24, y: -16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.82, x: -20, y: -12, transition: transitionExitQuick }
              }
              transition={reduced ? { duration: 0.1 } : springLiquid}
              style={{ transformOrigin: "32px 32px" }}
              className="relative z-10 flex h-full w-[min(22rem,88vw)] flex-row overflow-hidden rounded-r-[var(--radius-card)] border-r border-line bg-surface-elevated shadow-tinted-lg"
            >
              <div className="flex min-w-0 flex-1 flex-col overflow-y-auto p-5">
                <div className="mb-5 flex items-center justify-between gap-3 border-b-2 border-dashed border-line pb-4">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <MoonLogoMark variant="crescent" className="h-9 w-9" />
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
                        prefetch={false}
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
              </div>

              {/* Boutique sideways brand logo ribbon along the drawer's outer edge */}
              <div
                aria-hidden="true"
                className="flex w-12 shrink-0 flex-col items-center justify-center gap-3 border-l-2 border-dashed border-line bg-surface/70 py-6"
              >
                <span className="rotate-180 font-display text-ui font-medium tracking-[0.04em] whitespace-nowrap text-ink-secondary [writing-mode:vertical-rl]">
                  {shopConfig.name}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center [&_svg]:h-8 [&_svg]:w-8">
                  <MoonLogoMark variant="crescent" className="opacity-95" />
                </span>
              </div>
            </m.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
