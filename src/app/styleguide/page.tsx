import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { ArrowLeft, Heart, Play, ShoppingBag, Star } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { shopConfig } from "@/config/shop";
import { styleguideSampleProducts } from "@/data/sample-products";
import { InteractionsShowcase } from "@/components/styleguide/interactions-showcase";
import {
  ButtonLoadingDemo,
  ChipRowDemo,
  InputGalleryDemo,
  MotionSampleDemo,
} from "./styleguide-demos";

export const metadata: Metadata = {
  title: "Style Guide",
  description:
    "Design tokens, typography, buttons, inputs, product card, and signature interactions.",
  alternates: { canonical: "/styleguide" },
  robots: { index: false, follow: false },
};

const coreSwatches = [
  {
    name: "Page",
    token: "--color-page",
    value: "oklch(0.985 0.008 265)",
    note: "Main background",
    bgClass: "bg-page border border-line",
    textClass: "text-ink",
  },
  {
    name: "Surface",
    token: "--color-surface",
    value: "oklch(0.955 0.022 265)",
    note: "Soft bands and panels",
    bgClass: "bg-surface border border-line",
    textClass: "text-ink",
  },
  {
    name: "Line",
    token: "--color-line",
    value: "oklch(0.88 0.04 265)",
    note: "Hairlines and borders",
    bgClass: "bg-line border border-line-strong",
    textClass: "text-ink",
  },
  {
    name: "Accent",
    token: "--color-accent",
    value: "oklch(0.72 0.11 265)",
    note: "Decoration only, never small text",
    bgClass: "bg-accent border border-transparent",
    textClass: "text-ink",
  },
  {
    name: "Button",
    token: "--color-button",
    value: "oklch(0.48 0.14 265)",
    note: "White text · Hover 0.42",
    bgClass: "bg-button border border-transparent",
    textClass: "text-button-text",
  },
  {
    name: "Text",
    token: "--color-text",
    value: "oklch(0.28 0.06 265)",
    note: "Primary readable ink",
    bgClass: "bg-ink border border-transparent",
    textClass: "text-button-text",
  },
];

const categorySwatches = [
  {
    name: "Soft blush",
    value: "oklch(0.955 0.026 12)",
    note: "Category backgrounds only",
    bgClass: "bg-category-blush",
  },
  {
    name: "Soft butter",
    value: "oklch(0.968 0.038 92)",
    note: "Category backgrounds only",
    bgClass: "bg-category-butter",
  },
];

const jumpLinks = [
  { href: "#colors", label: "Colors" },
  { href: "#type", label: "Type" },
  { href: "#buttons", label: "Buttons" },
  { href: "#inputs", label: "Inputs" },
  { href: "#cards", label: "Cards" },
  { href: "#interactions", label: "Interactions" },
  { href: "#config", label: "Config" },
];

export default function StyleguidePage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page relative pb-20">
      <div
        aria-hidden="true"
        className="bg-soft-glow pointer-events-none absolute inset-x-0 top-0 h-[44svh]"
      />

      <section className="container-nest relative z-10 pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="flex max-w-[46rem] flex-col gap-5">
          <p className="text-ui font-semibold text-ink-secondary">
            Design system and signature interactions
          </p>
          <h1 className="font-display text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl">
            Style guide for approval
          </h1>
          <p className="max-w-[62ch] text-base text-ink-secondary">
            One soft periwinkle hue (265), 4px spacing scale, three radii, three
            tinted shadow levels, and every reusable micro-interaction from
            INTERACTIONS.md.
          </p>
        </div>

        <nav
          aria-label="Style guide sections"
          className="-mx-2 mt-8 flex gap-2.5 overflow-x-auto px-2 py-2.5"
        >
          {jumpLinks.map((link) => (
            <ButtonLink
              key={link.href}
              href={link.href}
              variant="soft"
              size="sm"
            >
              {link.label}
            </ButtonLink>
          ))}
        </nav>
      </section>

      {/* Colors, shadows, radii */}
      <section
        id="colors"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[42rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Color tokens (hue 265)
          </h2>
          <p className="text-base text-ink-secondary">
            One calm hue keeps every surface, button, border, and shadow in
            harmony.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreSwatches.map((swatch) => (
            <div
              key={swatch.token}
              className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-elevated"
            >
              <div className={`flex min-h-28 items-end p-4 ${swatch.bgClass}`}>
                <span className={`font-display text-lg font-medium ${swatch.textClass}`}>
                  {swatch.name}
                </span>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <p className="text-ui font-semibold text-ink">{swatch.value}</p>
                <p className="text-ui text-ink-secondary">{swatch.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {categorySwatches.map((swatch) => (
            <div
              key={swatch.name}
              className={`flex flex-col gap-1 rounded-[var(--radius-card)] border border-line p-5 ${swatch.bgClass}`}
            >
              <p className="font-display text-lg font-medium text-ink">
                {swatch.name}
              </p>
              <p className="text-ui font-semibold text-ink">{swatch.value}</p>
              <p className="text-ui text-ink-secondary">{swatch.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-soft">
            <p className="font-display text-lg font-medium text-ink">Shadow level 1</p>
            <p className="mt-1 text-ui text-ink-secondary">Soft buttons and chips.</p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted">
            <p className="font-display text-lg font-medium text-ink">Shadow level 2</p>
            <p className="mt-1 text-ui text-ink-secondary">
              Card hover: 0 12px 32px -12px oklch(0.45 0.12 265 / 0.25).
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 shadow-tinted-lg">
            <p className="font-display text-lg font-medium text-ink">Shadow level 3</p>
            <p className="mt-1 text-ui text-ink-secondary">Drawers, menus, and toasts.</p>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section
        id="type"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[42rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Typography
          </h2>
          <p className="text-base text-ink-secondary">
            Fredoka (500 to 600) for headings, Nunito (400 to 700) for body.
            Body is 18px and nothing drops below 16px.
          </p>
        </div>

        <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          <div className="flex flex-col gap-1 border-b border-line pb-5">
            <span className="text-ui text-ink-secondary">Display · Fredoka 600</span>
            <p className="font-display text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl">
              Soft things for small beginnings
            </p>
          </div>

          <div className="flex flex-col gap-1 border-b border-line pb-5">
            <span className="text-ui text-ink-secondary">Body · Nunito 400 · 18px</span>
            <p className="max-w-[65ch] text-base text-ink">
              Paragraphs stay comfortably under 70 characters with strong hue-265
              contrast and zero faint grey text.
            </p>
          </div>

          <div className="flex flex-col gap-3 border-b border-line pb-5">
            <span className="text-ui text-ink-secondary">
              Hanging punctuation layout sample
            </span>
            <blockquote className="max-w-[54ch] pl-4">
              <p className="font-display text-xl font-medium leading-snug text-ink">
                “Opening quote marks sit outside the text edge so real parent
                quotes align cleanly.”
              </p>
            </blockquote>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-button text-button-text">
              <Play className="nudge-right-px h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink">
              <Heart className="h-5 w-5 translate-y-[0.5px]" aria-hidden="true" />
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink">
              <ShoppingBag className="h-5 w-5 nudge-up-px" aria-hidden="true" />
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink">
              <Star className="h-5 w-5 nudge-up-px" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section
        id="buttons"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[42rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Buttons and chips
          </h2>
          <p className="text-base text-ink-secondary">
            Every button stays on one line, uses hue 265, and shows a 3px focus
            ring on Tab.
          </p>
        </div>

        <div className="flex flex-col gap-8 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="soft" size="icon" aria-label="Sample wishlist icon">
              <Heart className="h-5 w-5 translate-y-[0.5px]" aria-hidden="true" />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <Button size="sm">Small (44px)</Button>
            <Button size="md">Medium (48px)</Button>
            <Button size="lg">Large (56px)</Button>
          </div>
          <div className="border-t border-line pt-6">
            <ButtonLoadingDemo />
          </div>
          <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-6">
            <Badge tone="surface">Surface tag</Badge>
            <Badge tone="solid">Solid tag</Badge>
            <Badge tone="outline">Outline tag</Badge>
            <Badge tone="blush">Blush category</Badge>
            <Badge tone="butter">Butter category</Badge>
          </div>
          <div className="border-t border-line pt-6">
            <ChipRowDemo />
          </div>
        </div>
      </section>

      {/* Inputs */}
      <section
        id="inputs"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[42rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Inputs and form controls
          </h2>
          <p className="text-base text-ink-secondary">
            16px+ labels, generous tap areas, and accessible rose error messages
            with icons.
          </p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          <InputGalleryDemo />
        </div>
      </section>

      {/* Product cards */}
      <section
        id="cards"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[46rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Product card
          </h2>
          <p className="text-base text-ink-secondary">
            4:5 ratio, liquid heart wishlist, fly-to-cart feedback, hover lift
            with second photo, and full touch usability.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {styleguideSampleProducts.map((product) => (
            <ProductCard key={product.id} product={product} enableMorph={false} />
          ))}
        </div>
      </section>

      {/* Signature interactions & custom baby loaders */}
      <section
        id="interactions"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[46rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Signature interactions and baby loaders
          </h2>
          <p className="text-base text-ink-secondary">
            Built in src/components/motion/ using press (500/30) and glide
            (380/34) springs from src/lib/motion-tokens.ts.
          </p>
        </div>
        <InteractionsShowcase />
        <div className="mt-6">
          <MotionSampleDemo />
        </div>
      </section>

      {/* Shop config */}
      <section
        id="config"
        className="container-nest scroll-mt-24 border-t border-line py-12 sm:py-16"
      >
        <div className="mb-8 flex max-w-[42rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            Shop config (placeholders)
          </h2>
          <p className="text-base text-ink-secondary">
            Stored in src/config/shop.ts so details update across every page.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:grid-cols-2 sm:p-8">
          <div className="flex flex-col gap-1">
            <dt className="text-ui text-ink-secondary">Name</dt>
            <dd className="font-display text-lg font-medium text-ink">
              {shopConfig.name}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-ui text-ink-secondary">Tagline</dt>
            <dd className="text-base font-semibold text-ink">
              {shopConfig.tagline}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-ui text-ink-secondary">Region and currency</dt>
            <dd className="text-base text-ink">
              {shopConfig.country} · {shopConfig.currency} (₹)
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-ui text-ink-secondary">Contact details</dt>
            <dd className="text-base text-ink">
              {shopConfig.contact.phoneDisplay} · {shopConfig.contact.email}
            </dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <ButtonLink href="/shop">Explore shop</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Back to home</span>
          </ButtonLink>
        </div>
      </section>
      </main>
    </LiquidRoute>
  );
}
