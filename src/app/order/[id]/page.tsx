"use client";

import { Suspense, use, useEffect, useState } from "react";
import { useShop } from "@/components/shop-provider";
import type { StoredOrder } from "@/lib/server-orders";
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
  const [serverOrder, setServerOrder] = useState<StoredOrder | null>(null);
  const [checkedServer, setCheckedServer] = useState(false);

  const localOrder = hydrated ? getLocalOrder(id) : null;

  useEffect(() => {
    if (!hydrated || localOrder) {
      return;
    }
    let active = true;
    fetch(`/api/orders/${encodeURIComponent(id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { order?: StoredOrder } | null) => {
        if (active && data?.order) setServerOrder(data.order);
      })
      .finally(() => {
        if (active) setCheckedServer(true);
      });
    return () => {
      active = false;
    };
  }, [hydrated, localOrder, id]);

  const order = localOrder ?? serverOrder;

  if (!hydrated || (!order && !checkedServer)) {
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
            title="Order not found"
            description="We could not find that test order on this device."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href="/track">Track an order</ButtonLink>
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
    <Suspense
      fallback={
        <main id="main-content" className="bg-soft-page flex-1 py-16">
          <CribMobileLoader label="Loading your order..." />
        </main>
      }
    >
      <OrderPlacedInner params={params} />
    </Suspense>
  );
}
