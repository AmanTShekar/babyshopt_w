"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
  ageGroups,
  categories,
  filterAndSortProducts,
} from "@/data/catalog";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import {
  OriginMenu,
  SkeletonHandoff,
  SleepingBearEmpty,
  TabPillGlide,
} from "@/components/motion";

const LazyBottomSheet = dynamic(
  () => import("@/components/motion/overlays").then((m) => m.BottomSheet),
  { ssr: false },
);

const priceOptions = [
  { value: 0, label: "All prices" },
  { value: 600, label: "Under ₹600" },
  { value: 1200, label: "Under ₹1,200" },
  { value: 2000, label: "Under ₹2,000" },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "New in" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export function ShopCatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetEverOpened, setSheetEverOpened] = useState(false);
  const filterBtnRef = useRef<HTMLButtonElement | null>(null);

  const category = searchParams.get("category") ?? "all";
  const age = searchParams.get("age") ?? "all";
  const maxPrice = Number(searchParams.get("maxPrice") ?? "0") || 0;
  const sort = searchParams.get("sort") ?? "featured";

  function updateParams(patch: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(patch)) {
      if (!val || val === "all" || val === "0" || (key === "sort" && val === "featured")) {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  function clearFilters() {
    router.replace("/shop", { scroll: false });
    setSheetOpen(false);
  }

  const filtered = useMemo(
    () =>
      filterAndSortProducts({
        category,
        age,
        priceMax: maxPrice > 0 ? maxPrice : undefined,
        sort,
      }),
    [category, age, maxPrice, sort],
  );

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (age !== "all" ? 1 : 0) +
    (maxPrice > 0 ? 1 : 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Category glide row */}
      <TabPillGlide
        layoutId="shop-category-pill"
        ariaLabel="Filter by category"
        value={category}
        onChange={(next) => updateParams({ category: next })}
        items={[
          { id: "all", label: "All items" },
          ...categories.map((cat) => ({
            id: cat.slug,
            label: cat.shortName,
            tone: cat.tone,
          })),
        ]}
      />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4">
        <div className="flex items-center gap-3">
          <Button
            ref={filterBtnRef}
            variant="soft"
            size="sm"
            onClick={() => {
              setSheetEverOpened(true);
              setSheetOpen(true);
            }}
            className="lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </Button>
          <p className="text-ui text-ink-secondary">
            <span className="font-semibold text-ink tabular-nums">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
          <OriginMenu
            label="Sort"
            value={sort}
            onChange={(val) => updateParams({ sort: val })}
            options={sortOptions}
          />
        </div>
      </div>

      {/* Desktop filter row (age + price) */}
      <div className="hidden flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 lg:flex">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-2 text-ui font-semibold text-ink">Age:</span>
          <Chip
            selected={age === "all"}
            onClick={() => updateParams({ age: "all" })}
          >
            All ages
          </Chip>
          {ageGroups.map((group) => (
            <Chip
              key={group.id}
              selected={age === group.id}
              onClick={() => updateParams({ age: group.id })}
            >
              {group.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
          <span className="mr-2 text-ui font-semibold text-ink">Price:</span>
          {priceOptions.map((opt) => (
            <Chip
              key={opt.value}
              selected={maxPrice === opt.value}
              onClick={() => updateParams({ maxPrice: String(opt.value) })}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Results grid */}
      <SkeletonHandoff
        loading={false}
        skeleton={
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[26rem] rounded-[var(--radius-card)] bg-line/60"
              />
            ))}
          </div>
        }
      >
        {filtered.length === 0 ? (
          <SleepingBearEmpty
            title="No items match those filters"
            description="Try removing one filter or browsing all placeholder pieces."
            action={<Button onClick={clearFilters}>Clear filters</Button>}
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
        )}
      </SkeletonHandoff>

      {/* Mobile Filters Bottom Sheet (lazy-loaded on first tap) */}
      {sheetEverOpened && (
        <LazyBottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title="Filters"
          triggerRef={filterBtnRef}
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-lg font-medium text-ink">Age</h3>
              <div className="flex flex-wrap gap-2">
                <Chip
                  selected={age === "all"}
                  onClick={() => updateParams({ age: "all" })}
                >
                  All ages
                </Chip>
                {ageGroups.map((group) => (
                  <Chip
                    key={group.id}
                    selected={age === group.id}
                    onClick={() => updateParams({ age: group.id })}
                  >
                    {group.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-5">
              <h3 className="font-display text-lg font-medium text-ink">Price</h3>
              <div className="flex flex-wrap gap-2">
                {priceOptions.map((opt) => (
                  <Chip
                    key={opt.value}
                    selected={maxPrice === opt.value}
                    onClick={() => updateParams({ maxPrice: String(opt.value) })}
                  >
                    {opt.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-line pt-5">
              <Button fullWidth onClick={() => setSheetOpen(false)}>
                Show {filtered.length} {filtered.length === 1 ? "item" : "items"}
              </Button>
              <Button variant="secondary" onClick={clearFilters}>
                Clear
              </Button>
            </div>
          </div>
        </LazyBottomSheet>
      )}
    </div>
  );
}
