"use client";

import { Suspense, use } from "react";
import { LiquidRoute } from "@/components/liquid-route";
import { useShop } from "@/components/shop-provider";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CribMobileLoader,
  SleepingBearEmpty,
  SuccessTick,
} from "@/components/motion";
import { formatPrice } from "@/lib/format";

function OrderPlacedInner({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getLocalOrder, hydrated } = useShop();

  const order = hydrated ? getLocalOrder(id) : null;

  if (!hydrated) {
    return (
      <main id="main-content" className="bg-soft-page flex-1 py-16">
        <CribMobileLoader label="Loading your order..." />
      </main>
    );
  }

  if (!order) {
    return (
      <main id="main-content" className="bg-soft-page flex-1 py-12 sm:py-16">
        <div className="container-nest max-w-2xl">
          <SleepingBearEmpty
            title="Order not found on this device"
            description="For privacy, use Track an order with your order number and phone number."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href={`/track?order=${encodeURIComponent(id)}`}>
                  Track this order
                </ButtonLink>
                <ButtonLink href="/shop" variant="secondary">
                  Browse shop
                </ButtonLink>
              </div>
            }
          />
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="bg-soft-page flex-1 py-12 sm:py-16">
      <div className="container-nest flex max-w-3xl flex-col gap-8">
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-8 text-center shadow-tinted-soft">
          <SuccessTick label="Test order confirmed" />
          <Badge tone="butter">Test mode order · No payment charged</Badge>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Thank you, {order.customer.fullName}
          </h1>
          <p className="max-w-[46ch] text-base text-ink-secondary">
            Your test order number is{" "}
            <strong className="text-ink tabular-nums">{order.id}</strong>. Keep
            it handy with your phone number to test order tracking.
          </p>
        </div>

        <section className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-ink">
            Order summary
          </h2>
          <ul className="flex flex-col divide-y divide-line">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-start justify-between gap-4 py-3 text-ui"
              >
                <div>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-ink-secondary">
                    {item.ageLabel} · Qty {item.quantity}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-ink tabular-nums">
                  {formatPrice(item.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-line pt-4">
            <span className="font-display text-lg font-medium text-ink">
              Total
            </span>
            <span className="font-display text-2xl font-medium text-ink tabular-nums">
              {formatPrice(order.total)}
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-3 border-t border-line pt-4 text-ui sm:grid-cols-2">
            <div>
              <dt className="text-ink-secondary">Deliver to</dt>
              <dd className="font-semibold text-ink">
                {order.customer.address}, {order.customer.city} {order.customer.pincode}
              </dd>
            </div>
            <div>
              <dt className="text-ink-secondary">Payment method</dt>
              <dd className="font-semibold uppercase text-ink">
                {order.paymentMethod} (test)
              </dd>
            </div>
          </dl>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={`/track?order=${encodeURIComponent(order.id)}`}>
            Track this order
          </ButtonLink>
          <ButtonLink href="/shop" variant="secondary">
            Continue shopping
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}

export default function OrderPlacedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <LiquidRoute>
      <Suspense
        fallback={
          <main id="main-content" className="bg-soft-page flex-1 py-16">
            <CribMobileLoader label="Loading your order..." />
          </main>
        }
      >
        <OrderPlacedInner params={params} />
      </Suspense>
    </LiquidRoute>
  );
}
