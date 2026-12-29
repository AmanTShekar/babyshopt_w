import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import {
  AddToCartButton,
  WishlistButton,
} from "@/components/product/product-card-controls";
import { ProductPlaceholder } from "@/components/product/product-placeholder";

export interface ProductCardProps {
  product: Product;
  href?: string;
  sizes?: string;
  priority?: boolean;
  compactMobile?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  href,
  sizes = "(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw",
  priority = false,
  compactMobile = false,
  className,
}: ProductCardProps) {
  const targetHref = href ?? `/products/${product.slug}`;
  const primary = product.images[0];
  const secondary = product.images[1];
  const hasSwap = Boolean(secondary);

  const mediaContent = (
    <>
      <div
        className={cn(
          "product-card-image-primary absolute inset-0",
          hasSwap && "product-card-image-primary-swap",
        )}
      >
        {primary.src ? (
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
        ) : (
          <ProductPlaceholder
            label={compactMobile ? "" : primary.label}
            sublabel={compactMobile ? "Placeholder" : "4:5 brand placeholder"}
            tone={product.categoryTone}
            motif={primary.motif}
            variant="primary"
            className={
              compactMobile
                ? "gap-1.5 px-2 py-3 [&_svg]:h-12 [&_svg]:w-12 sm:gap-3 sm:px-5 sm:[&_svg]:h-20 sm:[&_svg]:w-20"
                : undefined
            }
          />
        )}
      </div>

      {secondary && (
        <div
          aria-hidden="true"
          className="product-card-image-secondary pointer-events-none absolute inset-0"
        >
          {secondary.src ? (
            <Image
              src={secondary.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover"
            />
          ) : (
            <ProductPlaceholder
              label={compactMobile ? "" : secondary.label}
              sublabel={compactMobile ? "Hover view" : "Shown on hover"}
              tone={product.categoryTone}
              motif={secondary.motif}
              variant="secondary"
              className={
                compactMobile
                  ? "gap-1.5 px-2 py-3 [&_svg]:h-12 [&_svg]:w-12 sm:gap-3 sm:px-5 sm:[&_svg]:h-20 sm:[&_svg]:w-20"
                  : undefined
              }
            />
          )}
        </div>
      )}
    </>
  );

  return (
    <article
      className={cn(
        "product-card-lift group flex h-full min-w-0 flex-col border border-line bg-surface-elevated",
        compactMobile
          ? "rounded-[var(--radius-control)] p-2 sm:rounded-[var(--radius-card)] sm:p-3.5"
          : "rounded-[var(--radius-card)] p-3 sm:p-4",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden border border-line/60 bg-surface",
          compactMobile
            ? "rounded-[calc(var(--radius-control)-4px)] sm:rounded-[var(--radius-control)]"
            : "rounded-[var(--radius-control)]",
        )}
      >
        <Link
          href={targetHref}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          {mediaContent}
        </Link>

        <WishlistButton
          product={product}
          className={cn(
            "absolute z-10",
            compactMobile ? "top-1.5 right-1.5" : "top-3 right-3",
          )}
        />
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col", compactMobile ? "gap-1.5 pt-2.5 sm:gap-2 sm:pt-3" : "gap-3 pt-4")}>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="truncate text-ui text-ink-secondary">{product.ageLabel}</p>

          <h3 className="font-display text-base font-medium leading-snug text-ink sm:text-lg">
            <Link
              href={targetHref}
              className="line-clamp-2 hover:underline underline-offset-4"
            >
              {product.name}
            </Link>
          </h3>
        </div>

        <div className={cn("mt-auto flex flex-col pt-1", compactMobile ? "gap-2" : "gap-2.5")}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-sans text-base font-bold text-ink tabular-nums sm:text-lg">
              {formatPrice(product.price)}
            </p>
            {product.stockNote && (
              <p className="text-ui font-medium text-ink-secondary">
                {product.stockNote}
              </p>
            )}
          </div>

          <AddToCartButton
            product={product}
            size={compactMobile ? "sm" : "md"}
            compactMobile={compactMobile}
          />
        </div>
      </div>
    </article>
  );
}
