import { Suspense } from "react";
import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { SearchClient } from "@/components/shop/search-client";
import { CribMobileLoader } from "@/components/motion/baby-loaders";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across baby essentials by name, category, or age label.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex max-w-[42rem] flex-col gap-2">
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Search
          </h1>
          <p className="text-base text-ink-secondary">
            Instant results synced with your URL.
          </p>
        </header>

        <Suspense fallback={<CribMobileLoader label="Loading search..." />}>
          <SearchClient />
        </Suspense>
      </div>
      </main>
    </LiquidRoute>
  );
}
