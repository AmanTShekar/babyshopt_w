import { Suspense } from "react";
import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { DirectionsClient } from "@/components/directions/directions-client";
import { CribMobileLoader } from "@/components/motion/baby-loaders";

export const metadata: Metadata = {
  title: "Brand Directions",
  description:
    "Compare two hero directions and three stitched-moon logo wordmark options.",
  alternates: { canonical: "/directions" },
  robots: { index: false, follow: false },
};

export default function DirectionsPage() {
  return (
    <LiquidRoute>
      <main id="main-content" className="fabric-grain flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex max-w-[46rem] flex-col gap-2">
          <p className="text-ui font-semibold text-ink-secondary">
            Approval step · Growing up, one stitch at a time
          </p>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Hero and logo directions
          </h1>
          <p className="text-base text-ink-secondary">
            Switch between Direction A and Direction B, and preview all three
            stitched-moon logo options before locking in the final site style.
          </p>
        </header>

        <Suspense fallback={<CribMobileLoader label="Loading previews..." />}>
          <DirectionsClient />
        </Suspense>
      </div>
      </main>
    </LiquidRoute>
  );
}
