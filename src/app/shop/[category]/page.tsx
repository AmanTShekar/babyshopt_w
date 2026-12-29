import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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

export default async function CategoryPage({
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
    <main id="main-content" className="bg-soft-page flex-1 pb-16">
      <section className={`border-b border-line py-10 sm:py-14 ${bgClass}`}>
        <div className="container-nest flex flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-ui text-ink-secondary">
            <Link href="/" className="hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/shop" className="hover:text-ink hover:underline">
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
          <ButtonLink href="/shop" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to shop</span>
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
