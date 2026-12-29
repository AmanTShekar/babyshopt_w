"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { shopConfig } from "@/config/shop";
import {
  BrandWordmark,
  type LogoVariant,
} from "@/components/brand/logo-marks";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TabPillGlide } from "@/components/motion";
import { cn } from "@/lib/cn";

const logoOptions: Array<{
  id: LogoVariant;
  title: string;
  note: string;
}> = [
  {
    id: "crescent",
    title: "Option 1 · Crescent Stitch",
    note: "Stitched crescent moon inside a rounded pillow square, clean rounded wordmark.",
  },
  {
    id: "window",
    title: "Option 2 · Window Moon",
    note: "Nursery window arch framing a moon with dashed lining and soft lowercase wordmark.",
  },
  {
    id: "thread",
    title: "Option 3 · Thread Moon",
    note: "Continuous stitched thread moon paired with a dashed stitch underline.",
  },
];

function CloudLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 42"
      className={cn("h-8 w-24 text-line-strong/80", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 34h78a11 11 0 0 0 1.8-21.8A16 16 0 0 0 69.5 10a13 13 0 0 0-24.2 5.2A10 10 0 0 0 20 34Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DirectionAPreview({ logo }: { logo: LogoVariant }) {
  return (
    <section
      aria-label="Direction A preview"
      className="fabric-grain relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-page p-5 sm:p-10 lg:p-12"
    >
      <CloudLine className="animate-cloud-drift pointer-events-none absolute top-6 right-10 hidden lg:block" />
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Phone: photo first; Desktop: right */}
        <div className="order-1 mx-auto w-full max-w-[16rem] sm:max-w-[19rem] lg:order-2 lg:col-span-5 lg:max-w-[24rem]">
          <div className="nursery-arch relative aspect-[4/5] w-full overflow-hidden border border-line-strong bg-surface-elevated shadow-tinted">
            <Image
              src="/products/hero-blanket.jpg"
              alt="Dusty periwinkle and cream knitted baby blanket with wooden ring"
              fill
              sizes="(max-width: 639px) 256px, 384px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Phone: words + button below; Desktop: left with stitched thread */}
        <div className="order-2 flex flex-col items-start gap-4 lg:order-1 lg:col-span-7">
          <BrandWordmark variant={logo} />
          <h2 className="font-display text-3xl font-semibold leading-[1.06] text-ink sm:text-4xl">
            {shopConfig.tagline}
          </h2>
          <p className="max-w-[44ch] text-base text-ink-secondary">
            Direction A pairs calm fabric grain, one arched nursery window, and
            a single stitched thread starting straight below the button.
          </p>
          <div className="flex flex-col items-center pt-1 sm:items-start">
            <ButtonLink href="/#shop-by-age" size="lg">
              <span>Shop by age</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </ButtonLink>
            <div aria-hidden="true" className="stitch-thread-v ml-10 mt-2 h-14" />
          </div>
          <p className="text-ui text-ink-secondary">
            Growing up, one stitch at a time.
          </p>
        </div>
      </div>
    </section>
  );
}

function DirectionBPreview({ logo }: { logo: LogoVariant }) {
  return (
    <section
      aria-label="Direction B preview"
      className="fabric-grain relative overflow-hidden rounded-[var(--radius-card)] border-2 border-dashed border-line-strong bg-surface p-5 sm:p-10 lg:p-12"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <BrandWordmark variant={logo} />

        {/* Soft butter heirloom matting around the single nursery arch */}
        <div className="nursery-arch w-full max-w-[16rem] border-2 border-dashed border-line-strong bg-category-butter p-2.5 shadow-tinted-soft sm:max-w-[19rem]">
          <div className="nursery-arch relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface-elevated">
            <Image
              src="/products/muslin-wrap.jpg"
              alt="Ivory and pale butter cotton muslin wraps"
              fill
              sizes="(max-width: 639px) 256px, 304px"
              className="object-cover"
            />
          </div>
        </div>

        <h2 className="font-display text-3xl font-semibold leading-[1.06] text-ink sm:text-4xl">
          {shopConfig.tagline}
        </h2>
        <p className="max-w-[46ch] text-base text-ink-secondary">
          Direction B centers the arched window inside a warm butter heirloom
          mat and anchors the page with a horizontal stitched growth bar.
        </p>

        <div className="flex w-full max-w-md items-center gap-3 pt-1">
          <span aria-hidden="true" className="stitch-thread-h flex-1" />
          <ButtonLink href="/#shop-by-age" size="lg">
            <span>Shop by age</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </ButtonLink>
          <span aria-hidden="true" className="stitch-thread-h flex-1" />
        </div>
      </div>
    </section>
  );
}

export function DirectionsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDir = searchParams.get("dir") === "b" ? "b" : "a";
  const [direction, setDirection] = useState<"a" | "b">(initialDir);
  const [logo, setLogo] = useState<LogoVariant>("crescent");

  function switchDirection(next: string) {
    const d = next === "b" ? "b" : "a";
    setDirection(d);
    router.replace(`/directions?dir=${d}`, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Direction switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <TabPillGlide
          layoutId="direction-switch-pill"
          ariaLabel="Choose hero and brand direction"
          value={direction}
          onChange={switchDirection}
          items={[
            { id: "a", label: "Direction A" },
            { id: "b", label: "Direction B" },
          ]}
        />
        <Badge tone="surface">Pick one to lock in</Badge>
      </div>

      {/* Live hero direction preview */}
      {direction === "a" ? (
        <DirectionAPreview logo={logo} />
      ) : (
        <DirectionBPreview logo={logo} />
      )}

      {/* Both side-by-side summary + 3 stitched moon logos */}
      <section className="flex flex-col gap-6 border-t border-line pt-10">
        <div className="flex max-w-[44rem] flex-col gap-2">
          <h2 className="font-display text-2xl font-medium text-ink">
            3 stitched-moon logo options
          </h2>
          <p className="text-base text-ink-secondary">
            Tap any option to preview it inside the hero above, on both light
            fabric and the deeper night-sky footer hue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {logoOptions.map((opt) => {
            const active = logo === opt.id;
            return (
              <div
                key={opt.id}
                className={cn(
                  "flex flex-col gap-4 rounded-[var(--radius-card)] border bg-surface-elevated p-5",
                  active ? "border-2 border-button shadow-tinted" : "border-line",
                )}
              >
                <div className="fabric-grain flex min-h-24 items-center justify-center rounded-[var(--radius-control)] border border-line p-4">
                  <BrandWordmark variant={opt.id} />
                </div>
                <div className="bg-night flex min-h-20 items-center justify-center rounded-[var(--radius-control)] p-4">
                  <BrandWordmark variant={opt.id} inverted />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {opt.title}
                  </h3>
                  <p className="text-ui text-ink-secondary">{opt.note}</p>
                </div>
                <Button
                  variant={active ? "primary" : "secondary"}
                  size="sm"
                  fullWidth
                  onClick={() => setLogo(opt.id)}
                >
                  {active ? "Previewing" : "Preview logo"}
                </Button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
