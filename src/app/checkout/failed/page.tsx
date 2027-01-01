import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { AlertCircle, MessageCircle } from "lucide-react";
import { getWhatsappUrl, shopConfig } from "@/config/shop";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Payment could not finish",
  description: "Calm recovery screen for failed or interrupted payments.",
};

export default function FailedPaymentPage() {
  const waHref = getWhatsappUrl(
    `Hello! My payment did not finish on ${shopConfig.name}. Can you help?`,
  );

  return (
    <LiquidRoute>
      <main id="main-content" className="bg-page flex flex-1 items-center py-16">
      <div className="container-nest max-w-xl">
        <div className="flex flex-col items-center gap-5 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-8 text-center">
          <span
            aria-hidden="true"
            className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-error-surface text-error"
          >
            <AlertCircle className="h-8 w-8" strokeWidth={2.1} />
          </span>

          <div className="flex flex-col gap-2">
            <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Payment did not go through
            </h1>
            <p className="text-base text-ink-secondary">
              Your cart items are still saved safely on this device. No money is
              charged in this preview build. Try again when ready, or ask us on
              WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ButtonLink href="/checkout" size="lg">
              Try again
            </ButtonLink>
            <ButtonLink href="/cart" variant="secondary" size="lg">
              Back to cart
            </ButtonLink>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="tap-control inline-flex min-h-11 items-center gap-2 text-ui font-semibold text-ink hover:underline"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-button" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
      </main>
    </LiquidRoute>
  );
}
