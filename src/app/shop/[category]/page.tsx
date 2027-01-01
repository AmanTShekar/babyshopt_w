import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LiquidRoute } from "@/components/liquid-route";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/data/catalog";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const info = getCategoryBySlug(category);
  if (!info) return { title: "Category not found" };
  return {
    title: info.name,
    description: info.description,
    alternates: { canonical: `/shop/${info.slug}` },
  };
}

function CategoryShellFallback() {
  return (
    <>
      <section className="border-b border-line bg-surface py-10 sm:py-14">
        <div className="container-nest flex flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-ui text-ink-secondary">
            <Link href="/" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
              Shop
            </Link>
            <span aria-hidden="true">/</span>
            <span className="inline-block h-5 w-16 rounded-full bg-line/70" aria-hidden="true" />
          </nav>
          <div className="flex max-w-[44rem] flex-col gap-3" aria-hidden="true">
            <div className="h-10 w-56 rounded-[var(--radius-control)] bg-line/70" />
            <div className="h-5 w-full max-w-md rounded-full bg-line/60" />
          </div>
        </div>
      </section>
      <section className="container-nest pt-10 sm:pt-12" aria-busy="true" aria-label="Loading category items">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[4/5] w-full rounded-[var(--radius-card)] border border-line bg-surface-elevated"
            />
          ))}
        </div>
      </section>
    </>
  );
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const info = getCategoryBySlug(category);
  if (!info) notFound();

  const items = getProductsByCategory(info.slug);
  const bgClass =
    info.tone === "blush"
      ? "bg-category-blush"
      : info.tone === "butter"
        ? "bg-category-butter"
        : "bg-surface";

  return (
    <>
      <section className={`border-b border-line py-10 sm:py-14 ${bgClass}`}>
        <div className="container-nest flex flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-ui text-ink-secondary">
            <Link href="/" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop" transitionTypes={["nav-back"]} className="hover:text-ink hover:underline">
              Shop
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-ink">{info.shortName}</span>
          </nav>

          <div className="flex max-w-[44rem] flex-col gap-2">
            <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {info.name}
            </h1>
            <p className="text-base text-ink-secondary">{info.description}</p>
          </div>
        </div>
      </section>

      <section className="container-nest flex flex-col gap-8 pt-10 sm:pt-12">
        {items.length === 0 ? (
          <SleepingBearEmpty
            title="Nothing here yet"
            description="Browse the full shop while we add more pieces to this category."
            action={<ButtonLink href="/shop">View all items</ButtonLink>}
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
        )}

        <div>
          <ButtonLink href="/shop" transitionTypes={["nav-back"]} variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to shop</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 pb-16">
        <Suspense fallback={<CategoryShellFallback />}>
          <CategoryContent params={params} />
        </Suspense>
      </main>
    </LiquidRoute>
  );
}
