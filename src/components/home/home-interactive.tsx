"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ageGroups, products, type AgeGroupId } from "@/data/catalog";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { CardStack, MagneticButton } from "@/components/motion";
import {
  CloudLineSvg,
  StarStitchSvg,
  StitchedRulerLineSvg,
} from "@/components/brand/baby-svgs";
import { springLiquid, transitionReveal } from "@/lib/motion-tokens";
import { cn } from "@/lib/cn";

export function HeroArchPhoto() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0.9, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : transitionReveal}
      className="relative mx-auto w-full max-w-[9.25rem] min-[390px]:max-w-[13.5rem] sm:max-w-[19rem] lg:max-w-[24.5rem]"
    >
      {/* Subtle tiny stitched stars around the nursery window */}
      <StarStitchSvg className="animate-star-twinkle pointer-events-none absolute -top-3 -left-3 hidden h-6 w-6 lg:block" />
      <StarStitchSvg className="animate-star-twinkle pointer-events-none absolute -right-3 bottom-12 hidden h-5 w-5 lg:block [animation-delay:-2.4s]" />

      {/* Nursery window arch frame (no floating stat boxes) */}
      <div className="nursery-arch border-2 border-dashed border-line-strong bg-surface-elevated p-2 shadow-tinted-lg">
        <div className="nursery-arch relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
          <Image
            src="/products/hero-blanket.jpg"
            alt="Folded dusty periwinkle and cream knitted baby blanket beside a wooden teething ring"
            fill
            priority
            sizes="(max-width: 639px) 240px, (max-width: 1023px) 304px, 392px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </motion.div>
  );
}

export function HeroClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-4 overflow-hidden"
    >
      <div className="container-nest relative h-20">
        <CloudLineSvg className="animate-cloud-drift absolute top-0 right-4 hidden h-7 w-20 text-line-strong/70 min-[390px]:block sm:h-9 sm:w-28" />
        <CloudLineSvg className="animate-cloud-drift absolute top-8 left-10 hidden h-6 w-16 text-line-strong/55 lg:block [animation-delay:-7s]" />
        <StarStitchSvg className="animate-star-twinkle absolute top-3 left-1/3 hidden h-4 w-4 lg:block [animation-delay:-1.2s]" />
      </div>
    </div>
  );
}

export function HeroMagneticCta() {
  return (
    <MagneticButton>
      <ButtonLink
        href="#shop-by-age"
        size="md"
        className="sm:min-h-14 sm:px-7 sm:text-base"
      >
        <span>Shop by age</span>
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
      </ButtonLink>
    </MagneticButton>
  );
}

/**
 * Horizontal growth-chart age picker: stitched ruler line runs horizontally with marks per age.
 */
export function GrowthChartAgePicker() {
  const reduced = useReducedMotion();
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>("0-3");
  const matching = products.filter((p) => p.ageGroup === selectedAge).slice(0, 4);
  const currentAge = ageGroups.find((a) => a.id === selectedAge);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative -mx-2 flex-1 overflow-x-auto px-2 py-3">
          {/* Stitched growth-chart ruler SVG */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[0.65rem] right-6 left-6 hidden sm:block"
          >
            <StitchedRulerLineSvg />
          </div>

          <div
            role="tablist"
            aria-label="Growth chart age selector"
            className="relative flex items-start justify-between gap-2 sm:gap-4"
          >
            {ageGroups.map((group) => {
              const selected = group.id === selectedAge;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedAge(group.id)}
                  className="tap-control group relative flex shrink-0 cursor-pointer flex-col items-center gap-2.5 rounded-[var(--radius-control)] px-2 pb-1 pt-0.5 focus-visible:outline-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 h-4 w-4 rounded-full border-2 transition-colors",
                      selected
                        ? "border-button bg-button shadow-tinted-soft"
                        : "border-thread bg-page group-hover:border-button",
                    )}
                  />
                  <span
                    className={cn(
                      "relative inline-flex min-h-11 items-center rounded-full border px-4 text-ui font-semibold whitespace-nowrap transition-colors",
                      selected
                        ? "border-transparent text-button-text"
                        : "border-line bg-surface-elevated text-ink group-hover:border-line-strong",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="growth-chart-pill"
                        transition={reduced ? { duration: 0 } : springLiquid}
                        style={{ borderRadius: 9999 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-button shadow-tinted-soft"
                      />
                    )}
                    <span className="relative z-10">{group.short}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ButtonLink href={`/shop?age=${selectedAge}`} variant="secondary" size="sm">
          <span>All {currentAge?.short}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 lg:grid-cols-4">
        {matching.map((product) => (
          <div key={product.id} className="nursery-shelf">
            <ProductCard product={product} compactMobile />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StitchDrawLine() {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 600 18"
      className="h-5 w-full text-thread"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M4 9H596"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="8 7"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={reduced ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function GiftSetStackDemo() {
  return (
    <CardStack
      items={[
        {
          id: "gift-1",
          label: "Blush knit cap",
          caption: "Soft ties",
          tone: "blush",
          imageSrc: "/products/knitted-cap.jpg",
          imageAlt: "Pale blush knitted baby bonnet with soft ties",
        },
        {
          id: "gift-2",
          label: "Muslin wrap",
          caption: "Airy cotton",
          tone: "butter",
          imageSrc: "/products/muslin-wrap.jpg",
          imageAlt: "Ivory and butter cream double-gauze muslin wraps",
        },
        {
          id: "gift-3",
          label: "Welcome set",
          caption: "3 paired essentials",
          tone: "default",
          imageSrc: "/products/gift-set.jpg",
          imageAlt: "Welcome home newborn gift pouch tied with a periwinkle ribbon",
        },
      ]}
    />
  );
}
