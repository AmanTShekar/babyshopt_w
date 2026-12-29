"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { shopConfig } from "@/config/shop";
import { useShop } from "@/components/shop-provider";
import { ButtonLink } from "@/components/ui/button";
import {
  DeliveryMeter,
  HoldToConfirm,
  RollingNumber,
  RollingPrice,
  SleepingBearEmpty,
} from "@/components/motion";
import { springGlide, transitionExitQuick } from "@/lib/motion-tokens";

export function CartDrawer() {
  const reduced = useReducedMotion();
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTriggerRef,
  } = useShop();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCartOpen(false);
        cartTriggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, setCartOpen, cartTriggerRef]);

  function handleClose() {
    setCartOpen(false);
    cartTriggerRef.current?.focus();
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : transitionExitQuick}
            onClick={handleClose}
            className="absolute inset-0 bg-[oklch(0.28_0.06_265/0.35)] backdrop-blur-[2px]"
          />

          <motion.aside
            initial={reduced ? { opacity: 0 } : { x: "100%" }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: "100%" }}
            transition={reduced ? { duration: 0.1 } : springGlide}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line bg-surface-elevated shadow-tinted-lg"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-xl font-medium text-ink">
                  Your cart
                </h2>
                <span className="text-ui text-ink-secondary">
                  (<RollingNumber value={cartCount} />)
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close cart"
                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-line"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                <SleepingBearEmpty
                  title="Your cart is resting"
                  description="Add a soft piece from the shop and it will wait here for you."
                  action={
                    <ButtonLink href="/shop" onClick={handleClose}>
                      Browse shop
                    </ButtonLink>
                  }
                />
              ) : (
                <div className="flex flex-col gap-4">
                  {shopConfig.freeDeliveryThreshold !== null && (
                    <DeliveryMeter
                      subtotal={cartSubtotal}
                      threshold={shopConfig.freeDeliveryThreshold}
                    />
                  )}

                  <ul className="flex flex-col divide-y divide-line">
                    {cartItems.map(({ product, quantity, lineTotal }) => (
                      <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={handleClose}
                          className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-[var(--radius-control)] border border-line bg-surface"
                        >
                          <Image
                            src={product.images[0].src ?? "/products/hero-blanket.jpg"}
                            alt={product.images[0].alt}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={handleClose}
                              className="line-clamp-2 font-display text-base font-medium leading-snug text-ink hover:underline"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="tap-control inline-flex h-11 w-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-line bg-surface">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-line"
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <span className="min-w-8 text-center text-ui font-semibold text-ink tabular-nums">
                                <RollingNumber value={quantity} />
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-line"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <RollingPrice
                              amount={lineTotal}
                              className="font-sans text-base font-bold text-ink"
                            />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <HoldToConfirm
                      label="Hold to clear"
                      confirmingLabel="Keep holding..."
                      doneLabel="Cleared"
                      plainFallbackLabel="Clear"
                      onConfirm={() => clearCart(true)}
                      variant="ghost"
                    />
                  </div>
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="flex flex-col gap-3 border-t border-line bg-page px-5 py-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-medium text-ink-secondary">
                    Subtotal
                  </span>
                  <RollingPrice
                    amount={cartSubtotal}
                    className="font-display text-xl font-medium text-ink"
                  />
                </div>
                <p className="text-ui text-ink-secondary">
                  Test-mode checkout only. No real payments are taken yet.
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <ButtonLink
                    href="/checkout"
                    fullWidth
                    size="md"
                    onClick={handleClose}
                  >
                    Checkout
                  </ButtonLink>
                  <ButtonLink
                    href="/cart"
                    variant="secondary"
                    size="md"
                    onClick={handleClose}
                  >
                    View cart
                  </ButtonLink>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
