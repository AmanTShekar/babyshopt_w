"use client";

import Image from "next/image";
import Link from "next/link";
import { LiquidRoute } from "@/components/liquid-route";
import { Minus, Plus, Trash2 } from "lucide-react";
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
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex max-w-[42rem] flex-col gap-2">
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Your cart
          </h1>
          <p className="text-base text-ink-secondary">
            Your cart stays saved on this device even if you refresh.
          </p>
        </header>

        {cartItems.length === 0 ? (
          <SleepingBearEmpty
            title="Your cart is resting"
            description="Add a soft item from the shop and it will appear right here."
            action={<ButtonLink href="/shop">Browse shop</ButtonLink>}
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-8">
              {shopConfig.freeDeliveryThreshold !== null && (
                <DeliveryMeter
                  subtotal={cartSubtotal}
                  threshold={shopConfig.freeDeliveryThreshold}
                />
              )}

              <ul className="flex flex-col divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface-elevated px-5">
                {cartItems.map(({ product, quantity, lineTotal }) => (
                  <li key={product.id} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-[var(--radius-control)] border border-line bg-surface"
                    >
                      <Image
                        src={product.images[0].src ?? "/products/hero-blanket.jpg"}
                        alt={product.images[0].alt}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="text-ui text-ink-secondary">
                        {product.ageLabel}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-display text-lg font-medium text-ink hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="text-ui text-ink-secondary tabular-nums">
                        {formatPrice(product.price)} each
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex items-center rounded-full border border-line bg-surface">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-line"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-9 text-center text-ui font-semibold text-ink tabular-nums">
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
                        className="min-w-20 text-right font-sans text-base font-bold text-ink"
                      />

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="tap-control inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div>
                <HoldToConfirm
                  label="Hold to clear cart"
                  confirmingLabel="Keep holding..."
                  doneLabel="Cleared"
                  plainFallbackLabel="Or tap to clear"
                  onConfirm={() => clearCart(true)}
                  variant="ghost"
                />
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft">
                <h2 className="font-display text-xl font-medium text-ink">
                  Summary
                </h2>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-base text-ink-secondary">Subtotal</span>
                  <RollingPrice
                    amount={cartSubtotal}
                    className="font-sans text-base font-bold text-ink"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base text-ink-secondary">Delivery</span>
                  <span className="text-ui text-ink-secondary">
                    Confirmed at launch
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="font-display text-lg font-medium text-ink">
                    Total
                  </span>
                  <RollingPrice
                    amount={cartSubtotal}
                    className="font-display text-2xl font-medium text-ink"
                  />
                </div>
                <p className="text-ui text-ink-secondary">
                  Checkout runs in test mode only. No real card, UPI, or money
                  is charged.
                </p>
                <ButtonLink href="/checkout" size="lg" fullWidth>
                  Proceed to checkout
                </ButtonLink>
                <ButtonLink href="/shop" variant="secondary" fullWidth>
                  Continue shopping
                </ButtonLink>
              </div>
            </aside>
          </div>
        )}
      </div>
      </main>
    </LiquidRoute>
  );
}
