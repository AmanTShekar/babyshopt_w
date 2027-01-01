"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LiquidRoute } from "@/components/liquid-route";
import { useShop } from "@/components/shop-provider";
import { trackOrderSchema } from "@/lib/schemas";
import type { StoredOrder } from "@/lib/server-orders";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CribMobileLoader, ErrorShake } from "@/components/motion";
import { formatPrice } from "@/lib/format";

function TrackFormInner() {
  const searchParams = useSearchParams();
  const { getLocalOrder, orders } = useShop();

  const [orderId, setOrderId] = useState(searchParams.get("order") ?? "");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [errorKey, setErrorKey] = useState(0);
  const [result, setResult] = useState<StoredOrder | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = trackOrderSchema.safeParse({ orderId, phone });
    if (!parsed.success) {
      const first = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      setError(first ?? "Enter a valid order number and phone number.");
      setErrorKey((k) => k + 1);
      setResult(null);
      return;
    }

    setError(undefined);
    setSearched(true);

    // Check local saved test orders first, then server memory store
    const local = getLocalOrder(parsed.data.orderId, parsed.data.phone);
    if (local) {
      setResult(local);
      return;
    }

    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(parsed.data.orderId)}?phone=${encodeURIComponent(parsed.data.phone)}`,
      );
      if (res.ok) {
        const data = (await res.json()) as { order?: StoredOrder };
        setResult(data.order ?? null);
        return;
      }
    } catch {
      // Fallback error below
    }

    setResult(null);
    setError("No matching test order found for that order number and phone.");
    setErrorKey((k) => k + 1);
  }

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="tr-order" label="Order number" required>
            <Input
              id="tr-order"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="LN-123456"
            />
          </Field>
          <Field id="tr-phone" label="Phone number" required>
            <Input
              id="tr-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98000 00000"
            />
          </Field>
        </div>

        <ErrorShake error={error} errorKey={errorKey} id="tr-err" />

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg">
            Find order
          </Button>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Contact help
          </ButtonLink>
        </div>
      </form>

      {result && (
        <section className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-medium text-ink">
              Order {result.id}
            </h2>
            <Badge tone="butter">{result.status}</Badge>
          </div>
          <p className="text-base text-ink-secondary">
            Placed for {result.customer.fullName} ({result.customer.city}{" "}
            {result.customer.pincode}) · Total{" "}
            <strong className="text-ink tabular-nums">
              {formatPrice(result.total)}
            </strong>
          </p>
          <p className="text-ui text-ink-secondary">
            Real courier tracking connects after Phase 7 launch setup.
          </p>
        </section>
      )}

      {!result && !searched && orders.length > 0 && (
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
          <p className="text-ui font-semibold text-ink">
            Recent test orders on this device:
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {orders.slice(0, 4).map((o) => (
              <li key={o.id}>
                <ButtonLink
                  href={`/order/${o.id}`}
                  variant="soft"
                  size="sm"
                >
                  {o.id}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
        <div className="container-nest flex max-w-3xl flex-col gap-8">
          <header className="flex flex-col gap-2">
            <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              Track your order
            </h1>
            <p className="text-base text-ink-secondary">
              Enter your test order number and phone number to check status.
            </p>
          </header>

          <Suspense fallback={<CribMobileLoader label="Loading tracker..." />}>
            <TrackFormInner />
          </Suspense>
        </div>
      </main>
    </LiquidRoute>
  );
}
