import Image from "next/image";
import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { ArrowRight } from "lucide-react";
import { shopConfig } from "@/config/shop";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${shopConfig.name} and our calm approach to baby essentials.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-16">
      <div className="container-nest flex flex-col gap-12">
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              About {shopConfig.name}
            </h1>
            <p className="max-w-[58ch] text-base text-ink-secondary">
              {shopConfig.tagline} This placeholder story page is ready for your
              real founding story, team note, and workshop photos.
            </p>
            <p className="max-w-[58ch] text-base text-ink">
              Every part of the shop stays simple, readable, and calm so busy
              parents can pick essentials without clutter, fake timers, or noisy
              pop-ups.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/shop" size="lg">
                <span>Browse shop</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Contact us
              </ButtonLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:col-span-5">
            <div className="nursery-arch relative aspect-[4/5] overflow-hidden border-2 border-dashed border-line-strong bg-surface-elevated p-2 shadow-tinted">
              <div className="nursery-arch relative h-full w-full overflow-hidden">
                <Image
                  src="/products/fabric-macro.jpg"
                  alt="Macro close-up of layered ivory cotton muslin and dusty periwinkle knit blanket"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      </main>
    </LiquidRoute>
  );
}
