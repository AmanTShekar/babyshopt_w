import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { getWhatsappUrl, shopConfig } from "@/config/shop";
import { ContactForm } from "@/components/contact-form";
import { ProductPlaceholder } from "@/components/product/product-placeholder";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${shopConfig.name} by phone, WhatsApp, or message.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-10">
        <header className="flex max-w-[44rem] flex-col gap-2">
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Contact us
          </h1>
          <p className="text-base text-ink-secondary">
            Placeholder contact details below. Update them in src/config/shop.ts
            before launch.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-button" aria-hidden="true" />
                <div>
                  <p className="text-ui font-semibold text-ink">Phone</p>
                  <a
                    href={shopConfig.contact.phoneHref}
                    className="text-base text-ink-secondary hover:text-ink hover:underline"
                  >
                    {shopConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-button" aria-hidden="true" />
                <div>
                  <p className="text-ui font-semibold text-ink">Address</p>
                  <p className="text-base text-ink-secondary">
                    {shopConfig.contact.addressLine} · {shopConfig.contact.city}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-button" aria-hidden="true" />
                <div>
                  <p className="text-ui font-semibold text-ink">Hours</p>
                  <p className="text-base text-ink-secondary">
                    {shopConfig.contact.hours}
                  </p>
                </div>
              </div>
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="tap-control mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-button px-5 text-ui font-semibold whitespace-nowrap text-button-text shadow-tinted-soft hover:bg-button-hover"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-elevated">
              <ProductPlaceholder
                label="Map placeholder"
                sublabel="Add your real store location embed later"
                tone="default"
                motif="cloud"
              />
            </div>
          </div>
        </div>
      </div>
      </main>
    </LiquidRoute>
  );
}
