"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LiquidRoute } from "@/components/liquid-route";
import { ArrowRight } from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { checkoutSchema, type PaymentMethod } from "@/lib/schemas";
import type { StoredOrder } from "@/lib/server-orders";
import { ButtonLink } from "@/components/ui/button";
import { Field, Input, RadioOption, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ErrorShake,
  ProgressButton,
  RollingPrice,
  SleepingBearEmpty,
  ToggleSquash,
  type ProgressButtonStatus,
} from "@/components/motion";
import { formatPrice } from "@/lib/format";

type FieldErrors = Partial<Record<string, string>>;

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartSubtotal, clearCart, saveOrder, pushToast } = useShop();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorKey, setErrorKey] = useState(0);
  const [formError, setFormError] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<ProgressButtonStatus>("idle");

  if (cartItems.length === 0) {
    return (
      <LiquidRoute>
        <main id="main-content" className="bg-soft-page flex-1 py-12 sm:py-16">
          <div className="container-nest max-w-2xl">
            <SleepingBearEmpty
              title="Nothing to check out yet"
              description="Add an item to your cart before opening test checkout."
              action={<ButtonLink href="/shop">Browse shop</ButtonLink>}
            />
          </div>
        </main>
      </LiquidRoute>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const payload = {
      fullName,
      phone,
      email,
      address,
      city,
      pincode,
      giftWrap,
      giftNote: giftNote.trim() || undefined,
      paymentMethod,
      items: cartItems.map((c) => ({
        productId: c.product.id,
        quantity: c.quantity,
      })),
    };

    const parsed = checkoutSchema.safeParse(payload);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const next: FieldErrors = {};
      for (const [k, msgs] of Object.entries(flat)) {
        if (msgs && msgs[0]) next[k] = msgs[0];
      }
      setFieldErrors(next);
      setFormError("Please fix the highlighted fields before placing your test order.");
      setErrorKey((k) => k + 1);
      const firstKey = Object.keys(next)[0];
      if (firstKey) document.getElementById(`co-${firstKey}`)?.focus();
      return;
    }

    setFieldErrors({});
    setFormError(undefined);
    setStatus("loading");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        order?: StoredOrder;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !data.order) {
        setStatus("error");
        setFormError(data.error ?? "Could not place test order. Please try again.");
        setErrorKey((k) => k + 1);
        setTimeout(() => setStatus("idle"), 1500);
        return;
      }

      saveOrder(data.order);
      clearCart(false);
      setStatus("success");
      pushToast({ message: `Test order ${data.order.id} placed` });
      router.push(`/order/${data.order.id}`);
    } catch {
      setStatus("error");
      setFormError(
        "Network error while placing your test order. Check your connection and try again.",
      );
      setErrorKey((k) => k + 1);
      setTimeout(() => setStatus("idle"), 1500);
    }
  }

  return (
    <LiquidRoute>
      <main id="main-content" className="bg-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex flex-col items-start gap-3">
          <Badge tone="butter">Test mode only · No real payment</Badge>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Checkout
          </h1>
          <p className="max-w-[56ch] text-base text-ink-secondary">
            Totals are recalculated and validated with Zod on the server. Real
            Razorpay payments and Supabase storage wait until Phase 7 approval.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8 lg:col-span-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ErrorShake error={fieldErrors.fullName} errorKey={errorKey} id="co-fullName-err">
                <Field id="co-fullName" label="Full name" required>
                  <Input
                    id="co-fullName"
                    autoComplete="name"
                    value={fullName}
                    invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? "co-fullName-err" : undefined}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setFieldErrors((f) => ({ ...f, fullName: undefined }));
                    }}
                    placeholder="Parent name"
                  />
                </Field>
              </ErrorShake>

              <ErrorShake error={fieldErrors.phone} errorKey={errorKey} id="co-phone-err">
                <Field id="co-phone" label="Phone number" required>
                  <Input
                    id="co-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? "co-phone-err" : undefined}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setFieldErrors((f) => ({ ...f, phone: undefined }));
                    }}
                    placeholder="98000 00000"
                  />
                </Field>
              </ErrorShake>
            </div>

            <ErrorShake error={fieldErrors.email} errorKey={errorKey} id="co-email-err">
              <Field
                id="co-email"
                label="Email (optional)"
                hint="Leave blank if you prefer phone updates."
              >
                <Input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "co-email-err" : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setFieldErrors((f) => ({ ...f, email: undefined }));
                  }}
                  placeholder="you@example.com"
                />
              </Field>
            </ErrorShake>

            <ErrorShake error={fieldErrors.address} errorKey={errorKey} id="co-address-err">
              <Field id="co-address" label="Delivery address" required>
                <Textarea
                  id="co-address"
                  rows={3}
                  autoComplete="street-address"
                  value={address}
                  invalid={Boolean(fieldErrors.address)}
                  aria-describedby={fieldErrors.address ? "co-address-err" : undefined}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setFieldErrors((f) => ({ ...f, address: undefined }));
                  }}
                  placeholder="House number, street, landmark"
                />
              </Field>
            </ErrorShake>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ErrorShake error={fieldErrors.city} errorKey={errorKey} id="co-city-err">
                <Field id="co-city" label="City" required>
                  <Input
                    id="co-city"
                    autoComplete="address-level2"
                    value={city}
                    invalid={Boolean(fieldErrors.city)}
                    aria-describedby={fieldErrors.city ? "co-city-err" : undefined}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setFieldErrors((f) => ({ ...f, city: undefined }));
                    }}
                    placeholder="City"
                  />
                </Field>
              </ErrorShake>

              <ErrorShake error={fieldErrors.pincode} errorKey={errorKey} id="co-pincode-err">
                <Field id="co-pincode" label="PIN code" required>
                  <Input
                    id="co-pincode"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={pincode}
                    invalid={Boolean(fieldErrors.pincode)}
                    aria-describedby={fieldErrors.pincode ? "co-pincode-err" : undefined}
                    onChange={(e) => {
                      setPincode(e.target.value);
                      setFieldErrors((f) => ({ ...f, pincode: undefined }));
                    }}
                    placeholder="560001"
                  />
                </Field>
              </ErrorShake>
            </div>

            <div className="flex flex-col gap-4 border-t border-line pt-6">
              <ToggleSquash
                id="co-gift-wrap"
                checked={giftWrap}
                onChange={setGiftWrap}
                label="Keep ready for gifting"
                description="No extra charge in test mode."
              />

              {giftWrap && (
                <Field id="co-gift-note" label="Gift note (optional)">
                  <Textarea
                    id="co-gift-note"
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write a warm note"
                  />
                </Field>
              )}
            </div>

            <fieldset className="flex flex-col gap-3 border-t border-line pt-6">
              <legend className="font-display text-lg font-medium text-ink">
                Payment choice (test mode)
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <RadioOption
                  id="co-upi"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                  label="UPI"
                  description="Simulated"
                />
                <RadioOption
                  id="co-card"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  label="Card"
                  description="Simulated"
                />
                <RadioOption
                  id="co-cod"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  label="Cash on delivery"
                  description="Simulated"
                />
              </div>
            </fieldset>

            {formError && (
              <p
                role="alert"
                className="rounded-[var(--radius-control)] border border-error/40 bg-error-surface px-4 py-3 text-ui font-semibold text-error"
              >
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <ProgressButton
                type="submit"
                size="lg"
                fullWidth
                status={status}
                idleLabel="Place test order"
                loadingLabel="Placing order"
                successLabel="Order placed"
                errorLabel="Try again"
                icon={<ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />}
              />
              <ButtonLink href="/checkout/failed" variant="ghost" size="sm">
                Preview failed payment screen
              </ButtonLink>
            </div>
          </form>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft">
              <h2 className="font-display text-xl font-medium text-ink">
                Order summary
              </h2>
              <ul className="flex flex-col divide-y divide-line">
                {cartItems.map(({ product, quantity, lineTotal }) => (
                  <li
                    key={product.id}
                    className="flex items-start justify-between gap-3 py-3 text-ui"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{product.name}</p>
                      <p className="text-ink-secondary">Qty {quantity}</p>
                    </div>
                    <span className="shrink-0 font-semibold text-ink tabular-nums">
                      {formatPrice(lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>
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
                No money is charged. Shipping charges will be confirmed before
                launch.
              </p>
            </div>
          </aside>
        </div>
      </div>
      </main>
    </LiquidRoute>
  );
}
