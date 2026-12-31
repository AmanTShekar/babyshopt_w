import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { categories } from "@/data/catalog";
import { getWhatsappUrl, shopConfig } from "@/config/shop";
import { BrandWordmark } from "@/components/brand/logo-marks";
import { SoftRibbonBowSvg, TinySparkleSvg } from "@/components/brand/baby-svgs";

/**
 * Night-sky footer in a deeper shade of hue 265. Completely still.
 * The signature stitched thread finishes in a tied bow along the top edge.
 */
export function Footer() {
  return (
    <div className="mt-auto">
      <div
        aria-hidden="true"
        className="relative flex flex-col items-center bg-transparent pt-2"
      >
        <div className="stitch-thread-v h-9" />
        <div className="relative z-10 -mb-5 flex items-center justify-center">
          <SoftRibbonBowSvg />
        </div>
      </div>

      <footer className="night-surface relative overflow-hidden border-t-2 border-dashed border-night-line bg-night pb-12 pt-14 text-night-text">
        {/* Quiet static night-sky stars (completely still) */}
        <TinySparkleSvg className="pointer-events-none absolute top-10 left-[12%] hidden sm:block" />
        <TinySparkleSvg className="pointer-events-none absolute top-16 right-[14%] hidden h-3 w-3 sm:block" />
        <TinySparkleSvg className="pointer-events-none absolute right-[32%] bottom-20 hidden h-2.5 w-2.5 sm:block" />
        <div className="container-nest">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-3">
              <BrandWordmark variant="crescent" inverted />
              <p className="max-w-[28ch] text-ui text-night-muted">
                {shopConfig.tagline}
              </p>
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="tap-control mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-night-line bg-night-surface px-4 text-ui font-semibold whitespace-nowrap text-night-text hover:bg-[oklch(0.34_0.068_265)]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp help</span>
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-medium text-night-text">
                Categories
              </h2>
              <ul className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/shop/${cat.slug}`}
                      prefetch={false}
                      className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-medium text-night-text">
                Help & info
              </h2>
              <ul className="flex flex-col gap-1">
                <li>
                  <Link href="/directions" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Brand directions
                  </Link>
                </li>
                <li>
                  <Link href="/about" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/track" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Track order
                  </Link>
                </li>
                <li>
                  <Link href="/styleguide" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Style guide
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-medium text-night-text">
                Policies
              </h2>
              <ul className="flex flex-col gap-1">
                <li>
                  <Link href="/delivery" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/returns" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" prefetch={false} className="inline-flex min-h-11 items-center text-ui text-night-muted hover:text-night-text hover:underline underline-offset-4">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-night-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ui text-night-muted">
              {shopConfig.name} (placeholder details) · {shopConfig.contact.city}
            </p>
            <p className="text-ui text-night-muted">
              {shopConfig.contact.phoneDisplay} · {shopConfig.contact.email}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
