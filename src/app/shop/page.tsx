import { Suspense } from "react";
import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { ShopCatalogClient } from "@/components/shop/shop-catalog";
import { CribMobileLoader } from "@/components/motion/baby-loaders";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse baby essentials by age, category, and price. Filters stay in the URL for easy sharing.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex max-w-[44rem] flex-col gap-2">
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Shop all essentials
          </h1>
          <p className="text-base text-ink-secondary">
            Filter by category, age stage, or price. Filters stay in the link so
            sharing and the back button work smoothly.
          </p>
        </header>

        <Suspense fallback={<CribMobileLoader label="Loading catalog..." />}>
          <ShopCatalogClient />
        </Suspense>
      </div>
      </main>
    </LiquidRoute>
  );
}
