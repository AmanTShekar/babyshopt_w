import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, RotateCcw, Truck } from "lucide-react";
import { LiquidRoute } from "@/components/liquid-route";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/catalog";
import { getWhatsappUrl, shopConfig } from "@/config/shop";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/components/product/product-gallery";
import {
  AddToCartButton,
  WishlistButton,
} from "@/components/product/product-card-controls";
import { ProductCard } from "@/components/product/product-card";
import {
  RecentlyViewedStrip,
  SizeGuideButton,
} from "@/components/product/product-extras";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

function ProductShellFallback() {
  return (
    <div className="container-nest flex flex-col gap-12" aria-busy="true" aria-label="Loading product details">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-ui text-ink-secondary">
        <Link href="/" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
          Shop
        </Link>
      </nav>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12" aria-hidden="true">
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] w-full rounded-[var(--radius-card)] border border-line bg-surface-elevated" />
        </div>
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="h-7 w-32 rounded-full bg-surface" />
          <div className="h-11 w-3/4 rounded-[var(--radius-control)] bg-surface" />
          <div className="h-8 w-28 rounded-[var(--radius-control)] bg-surface" />
          <div className="h-14 w-full rounded-full bg-surface" />
        </div>
      </div>
    </div>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const waHref = getWhatsappUrl(
    `Hello! I have a question about "${product.name}" (${formatPrice(product.price)}) on ${shopConfig.name}.`,
  );

  const baseUrl = shopConfig.siteUrl.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.id,
    image: product.images
      .filter((img) => Boolean(img.src))
      .map((img) => `${baseUrl}${img.src}`),
    brand: {
      "@type": "Brand",
      name: shopConfig.name,
    },
    offers: {
      "@type": "Offer",
      url: `${baseUrl}/products/${product.slug}`,
      priceCurrency: shopConfig.currency,
      price: product.price,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="container-nest flex flex-col gap-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-ui text-ink-secondary"
        >
          <Link href="/" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/shop/${product.category}`}
            transitionTypes={["nav-back"]}
            className="hover:text-ink hover:underline"
          >
            {product.categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-ink">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ProductGallery product={product} />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                tone={
                  product.categoryTone === "blush"
                    ? "blush"
                    : product.categoryTone === "butter"
                      ? "butter"
                      : "surface"
                }
              >
                {product.categoryLabel}
              </Badge>
              {product.isNew && <Badge tone="outline">New in</Badge>}
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {product.name}
              </h1>
              <p className="font-display text-2xl font-medium text-ink tabular-nums">
                {formatPrice(product.price)}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-ui text-ink-secondary">{product.ageLabel}</p>
                {product.category === "wear" && <SizeGuideButton />}
              </div>
            </div>

            <p className="max-w-[58ch] text-base text-ink">
              {product.shortDescription}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex-1">
                <AddToCartButton productId={product.id} productName={product.name} size="lg" />
              </div>
              <WishlistButton
                productId={product.id}
                productName={product.name}
                className="h-14 w-14 min-w-14"
              />
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="tap-control inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-4 text-ui font-semibold whitespace-nowrap text-ink hover:bg-surface"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-button" aria-hidden="true" />
              <span>Ask about this item</span>
            </a>

            <dl className="grid grid-cols-1 gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
              <div className="border-b border-line pb-4">
                <dt className="text-ui font-semibold text-ink">Material</dt>
                <dd className="mt-1 text-ui text-ink-secondary">
                  {product.material}
                </dd>
              </div>
              <div className="border-b border-line pb-4">
                <dt className="text-ui font-semibold text-ink">Care</dt>
                <dd className="mt-1 text-ui text-ink-secondary">{product.care}</dd>
              </div>
              <div className="border-b border-line pb-4">
                <dt className="text-ui font-semibold text-ink">Stock status</dt>
                <dd className="mt-1 text-ui text-ink-secondary">
                  {product.stockNote ??
                    "Live stock count will appear once inventory is connected."}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-ui font-semibold text-ink">
                  <Truck className="h-4 w-4 text-button" aria-hidden="true" />
                  <span>Delivery</span>
                </dt>
                <dd className="mt-1 text-ui text-ink-secondary">
                  {product.deliveryNote}{" "}
                  <Link
                    href="/returns"
                    className="inline-flex items-center gap-1 font-semibold text-button hover:underline"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Returns info</span>
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Related items */}
        <section className="flex flex-col gap-6 border-t-2 border-dashed border-line pt-12">
          <h2 className="font-display text-2xl font-medium text-ink">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} compactMobile />
            ))}
          </div>
        </section>

        {/* Recently viewed */}
        <RecentlyViewedStrip currentId={product.id} />
      </div>

      {/* Calm floating iOS-glass mobile add-to-cart bar (< lg only) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="ios-glass pointer-events-auto flex w-full max-w-md items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2">
          <div className="min-w-0">
            <p className="truncate font-display text-ui font-medium text-ink">
              {product.name}
            </p>
            <p className="font-sans text-base font-bold text-ink tabular-nums">
              {formatPrice(product.price)}
            </p>
          </div>
          <div className="w-32 shrink-0 sm:w-40">
            <AddToCartButton
              productId={product.id}
              productName={product.name}
              size="sm"
              compactMobile
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <LiquidRoute>
      <main id="main-content" className="fabric-grain flex-1 pb-28 pt-8 sm:pt-12 lg:pb-16">
        <Suspense fallback={<ProductShellFallback />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
    </LiquidRoute>
  );
}
