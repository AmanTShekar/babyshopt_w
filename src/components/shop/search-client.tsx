"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, filterAndSortProducts } from "@/data/catalog";
import { SearchInput } from "@/components/ui/input";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  function setQuery(nextVal: string) {
    const cleaned = nextVal.trimStart();
    if (!cleaned.trim()) {
      router.replace("/search", { scroll: false });
    } else {
      router.replace(`/search?q=${encodeURIComponent(cleaned)}`, {
        scroll: false,
      });
    }
  }

  const results = useMemo(
    () => (q.trim() ? filterAndSortProducts({ query: q }) : []),
    [q],
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="max-w-xl">
        <SearchInput
          value={q}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search blanket, cap, muslin, gift..."
          aria-label="Search baby essentials"
        />
      </div>

      {!q.trim() ? (
        <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-ink">
            Browse by category
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <ButtonLink
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                variant="soft"
                size="sm"
              >
                {cat.name}
              </ButtonLink>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <SleepingBearEmpty
          title={`No matches for “${q.trim()}”`}
          description="Try a simpler word like blanket, cap, towel, or gift."
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/shop">Browse shop</ButtonLink>
            </div>
          }
        />
      ) : (
        <div className="flex flex-col gap-5">
          <p className="text-ui text-ink-secondary">
            Showing{" "}
            <span className="font-semibold text-ink tabular-nums">
              {results.length}
            </span>{" "}
            {results.length === 1 ? "result" : "results"} for{" "}
            <span className="font-semibold text-ink">“{q.trim()}”</span>
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
