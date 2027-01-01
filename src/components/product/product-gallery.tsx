"use client";

import { ViewTransition, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { Product } from "@/data/catalog";
import { ProductPlaceholder } from "@/components/product/product-placeholder";
import { cn } from "@/lib/cn";

const LazyZoomGallery = dynamic(
  () => import("@/components/motion/overlays").then((m) => m.ZoomGallery),
  { ssr: false },
);

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  function openGallery() {
    setEverOpened(true);
    setOpen(true);
  }

  const slides = product.images.map((img, idx) => ({
    src: img.src,
    alt: img.alt,
    label: img.label,
    content: (
      <ProductPlaceholder
        label={img.label}
        sublabel={`Photo ${idx + 1} of ${product.images.length}`}
        tone={product.categoryTone}
        motif={img.motif}
        variant={idx % 2 === 0 ? "primary" : "secondary"}
      />
    ),
  }));

  const current = product.images[active] ?? product.images[0];

  return (
    <div className="flex flex-col gap-4">
      <ViewTransition
        name={`product-photo-${product.id}`}
        share="liquid-morph"
        default="none"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-elevated shadow-tinted-soft">
          <button
            type="button"
            onClick={openGallery}
            aria-label={`Zoom photo ${active + 1} of ${product.images.length}`}
            className="group relative block h-full w-full cursor-zoom-in"
          >
            {current.src ? (
              <Image
                src={current.src}
                alt={current.alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <ProductPlaceholder
                label={current.label}
                sublabel="Tap to open zoom gallery"
                tone={product.categoryTone}
                motif={current.motif}
                variant={active % 2 === 0 ? "primary" : "secondary"}
              />
            )}

            <span className="absolute right-4 bottom-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface-elevated/95 px-4 text-ui font-semibold text-ink shadow-tinted-soft">
              <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Zoom</span>
            </span>
          </button>
        </div>
      </ViewTransition>

      <div
        role="tablist"
        aria-label="Product photo thumbnails"
        className="grid grid-cols-4 gap-3"
      >
        {product.images.map((img, idx) => (
          <button
            key={`${product.id}-img-${idx}`}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`Show ${img.label}`}
            onClick={() => setActive(idx)}
            className={cn(
              "relative aspect-[4/5] min-h-11 cursor-pointer overflow-hidden rounded-[var(--radius-control)] border-2 transition-colors",
              idx === active
                ? "border-button shadow-tinted-soft"
                : "border-line hover:border-line-strong",
            )}
          >
            {img.src ? (
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="20vw"
                className="object-cover"
              />
            ) : (
              <ProductPlaceholder
                label={String(idx + 1)}
                sublabel=""
                tone={product.categoryTone}
                motif={img.motif}
                variant={idx % 2 === 0 ? "primary" : "secondary"}
                className="gap-1 p-2 [&_svg]:h-8 [&_svg]:w-8"
              />
            )}
          </button>
        ))}
      </div>

      {everOpened && (
        <LazyZoomGallery
          open={open}
          slides={slides}
          index={active}
          onIndexChange={setActive}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
