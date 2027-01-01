import Image from "next/image";
import Link from "next/link";
import { LiquidRoute } from "@/components/liquid-route";
import { ArrowRight, MessageCircle } from "lucide-react";
import { categories, products } from "@/data/catalog";
import { getWhatsappUrl, shopConfig } from "@/config/shop";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import {
  BabyRattleIcon,
  CornerStitchMarks,
  GentleNeedleIcon,
  SoftRibbonBowSvg,
  StitchTagBadgeSvg,
  WashDropIcon,
} from "@/components/brand/baby-svgs";
import {
  GiftSetStackDemo,
  GrowthChartAgePicker,
  HeroArchPhoto,
  HeroClouds,
  HeroMagneticCta,
  StitchDrawLine,
} from "@/components/home/home-interactive";

const shelfPicks = products.filter((p) => p.isFeatured).slice(0, 4);

export default function HomePage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="fabric-grain relative flex flex-col">
      {/* 1. Hero (100svh min, photo-first on phone without scrolling, arched window right on desktop) */}
      <section className="relative flex min-h-[calc(100svh-4.75rem)] flex-col justify-center overflow-hidden py-3 pb-24 sm:py-10 sm:pb-24 lg:py-12">
        <HeroClouds />

        <div className="container-nest relative z-10 grid grid-cols-1 items-center gap-3 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Phone: arched photo first. Desktop: right column */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <HeroArchPhoto />
          </div>

          {/* Phone: headline & button directly under photo. Desktop: left with stitched thread */}
          <div className="order-2 flex flex-col items-center gap-2 text-center sm:gap-5 lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            <p className="inline-flex items-center gap-2 text-ui font-semibold text-ink-secondary">
              <BabyRattleIcon className="h-5 w-5 shrink-0" />
              <span className="sm:hidden">Growing up, one stitch at a time</span>
              <span className="hidden sm:inline">
                {shopConfig.name} · Growing up, one stitch at a time
              </span>
            </p>

            <h1 className="font-display text-[1.8rem] font-semibold leading-[1.05] text-ink min-[390px]:text-[2.15rem] sm:text-4xl">
              {shopConfig.tagline}
            </h1>

            <p className="hidden max-w-[48ch] text-base text-ink-secondary sm:block">
              Calm essentials chosen with parents in mind. Matching morning
              light, honest product details, and zero clutter.
            </p>

            <div className="flex flex-col items-center gap-2 pt-0.5 sm:pt-1 lg:items-start">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
                <HeroMagneticCta />
                <ButtonLink
                  href="/directions"
                  prefetch={false}
                  variant="secondary"
                  size="md"
                  className="sm:min-h-14 sm:px-7 sm:text-base"
                >
                  Compare styles
                </ButtonLink>
              </div>
              <div
                aria-hidden="true"
                className="stitch-thread-v ml-10 mt-2 hidden h-16 lg:block"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="stitch-divider" aria-hidden="true" />

      {/* 2. Age picker (thread becomes horizontal stitched growth chart) */}
      <section
        id="shop-by-age"
        className="scroll-mt-24 bg-surface py-14 sm:py-20"
      >
        <div className="container-nest flex flex-col gap-6">
          <div className="flex max-w-[42rem] flex-col gap-2">
            <h2 className="font-display text-2xl font-medium text-ink">
              Shop by age
            </h2>
            <p className="text-base text-ink-secondary">
              Follow the stitched growth chart to pick a stage. Age labels will
              be confirmed per item before launch.
            </p>
          </div>

          <GrowthChartAgePicker />
        </div>
      </section>

      <div className="stitch-divider" aria-hidden="true" />

      {/* 3. Nursery shelf (4 across desktop, 2 across phone) */}
      <section className="py-16 sm:py-20">
        <div className="container-nest flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-[42rem] flex-col gap-2">
              <h2 className="font-display text-2xl font-medium text-ink">
                On the nursery shelf
              </h2>
              <p className="text-base text-ink-secondary">
                Soft studio pieces shot in the same calm morning light.
              </p>
            </div>
            <ButtonLink href="/shop" prefetch={false} variant="secondary" size="sm">
              <span>Shop all</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 lg:grid-cols-4">
            {shelfPicks.map((product) => (
              <div key={product.id} className="nursery-shelf">
                <ProductCard product={product} compactMobile />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Gift sets feature with ribbon bow + tag + real photo CardStack */}
      <section className="relative overflow-hidden border-y-2 border-dashed border-line bg-surface py-16 sm:py-24">
        <div className="container-nest grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative flex flex-col items-start gap-5 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft sm:p-8 lg:col-span-6">
            <CornerStitchMarks />
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-strong bg-category-blush px-4 py-1.5 text-ui font-semibold text-ink">
              <StitchTagBadgeSvg className="h-4 w-4" />
              <span>Ribbon & gift tag</span>
            </span>
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Gift sets wrapped with care
            </h2>
            <p className="max-w-[46ch] text-base text-ink-secondary">
              Paired blanket, muslin wrap, and soft knit cap tucked into a
              drawstring cotton pouch. Hover on desktop or tap the stack to fan
              all three photos.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/shop/gifts" prefetch={false} size="md">
                <span>Explore gift sets</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </ButtonLink>
              <SoftRibbonBowSvg
                className="h-9 w-20"
                stroke="var(--color-button)"
                fill="var(--color-line)"
                knot="var(--color-button)"
              />
            </div>
          </div>

          <div className="py-4 lg:col-span-6">
            <GiftSetStackDemo />
          </div>
        </div>
      </section>

      {/* 5. Categories (arched nursery window real photography tiles) */}
      <section className="py-16 sm:py-20">
        <div className="container-nest flex flex-col gap-8">
          <div className="flex max-w-[42rem] flex-col gap-2">
            <h2 className="font-display text-2xl font-medium text-ink">
              Browse by routine
            </h2>
            <p className="text-base text-ink-secondary">
              Every category framed like a calm nursery window.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => {
              const bgClass =
                cat.tone === "blush"
                  ? "bg-category-blush"
                  : cat.tone === "butter"
                    ? "bg-category-butter"
                    : "bg-surface";
              return (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  prefetch={false}
                  className={`product-card-lift nursery-arch flex flex-col overflow-hidden border border-line p-2 pb-4 text-center ${bgClass}`}
                >
                  <div className="nursery-arch relative aspect-[4/5] w-full overflow-hidden border border-line/70 bg-surface-elevated">
                    <Image
                      src={cat.imageSrc}
                      alt={cat.imageAlt}
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <span className="mt-3 font-display text-base font-medium text-ink sm:text-lg">
                    {cat.shortName}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Materials and care (macro cotton weave close-up beside 3 true facts + line SVGs) */}
      <section className="border-t-2 border-dashed border-line py-16 sm:py-20">
        <div className="container-nest">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="stitch-frame rounded-[var(--radius-card)] bg-surface-elevated p-3 shadow-tinted-soft">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-control)] bg-surface">
                  <Image
                    src="/products/fabric-macro.jpg"
                    alt="Macro close-up of layered ivory cotton muslin and dusty periwinkle knitted cotton blanket"
                    fill
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                  Materials and care
                </h2>
                <StitchDrawLine />
              </div>

              <ul className="flex flex-col divide-y divide-line">
                <li className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface">
                    <GentleNeedleIcon />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink">
                      Honest fabric labels
                    </h3>
                    <p className="text-ui text-ink-secondary">
                      Exact fiber content and weave details will be added once
                      each item is confirmed. No unverified certificates or
                      claims.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface">
                    <WashDropIcon />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink">
                      Simple wash guidance
                    </h3>
                    <p className="text-ui text-ink-secondary">
                      Real wash care steps live right on every product page so
                      laundry stays predictable.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface">
                    <BabyRattleIcon />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink">
                      No invented reviews
                    </h3>
                    <p className="text-ui text-ink-secondary">
                      We keep quotes empty until real parents share words they
                      approve.
                    </p>
                  </div>
                </li>
              </ul>

              <blockquote className="rounded-[var(--radius-control)] border border-dashed border-line-strong bg-surface p-5 pl-7">
                <p className="font-display text-lg font-medium leading-snug text-ink">
                  “Real parent notes will sit right here once approved.”
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Help card connecting directly into stitched thread + tied bow footer */}
      <section className="container-nest pb-6 pt-4">
        <div className="relative flex flex-col items-start justify-between gap-6 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft sm:flex-row sm:items-center sm:p-8">
          <CornerStitchMarks className="hidden sm:block" />
          <div className="flex max-w-[38rem] flex-col gap-2">
            <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">
              Need help picking a size or gift?
            </h2>
            <p className="text-base text-ink-secondary">
              Send a quick note on WhatsApp, or check delivery and returns.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="tap-control inline-flex min-h-12 items-center gap-2 rounded-full bg-button px-6 text-ui font-semibold whitespace-nowrap text-button-text shadow-tinted-soft hover:bg-button-hover"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>WhatsApp help</span>
            </a>
            <ButtonLink href="/delivery" prefetch={false} variant="secondary" size="md">
              Delivery
            </ButtonLink>
            <ButtonLink href="/returns" prefetch={false} variant="soft" size="md">
              Returns
            </ButtonLink>
          </div>
        </div>
      </section>
      </main>
    </LiquidRoute>
  );
}
