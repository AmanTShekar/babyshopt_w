"use client";

import { useEffect, useRef, useState } from "react";
import { Ruler } from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { BottomSheet } from "@/components/motion/overlays";

const placeholderSizeRows = [
  { stage: "0–3 months", chest: "Confirm cm", length: "Confirm cm" },
  { stage: "3–6 months", chest: "Confirm cm", length: "Confirm cm" },
  { stage: "6–12 months", chest: "Confirm cm", length: "Confirm cm" },
  { stage: "12–24 months", chest: "Confirm cm", length: "Confirm cm" },
];

export function SizeGuideButton() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <Button
        ref={triggerRef}
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <Ruler className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Size guide</span>
      </Button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Size guide (placeholder)"
        triggerRef={triggerRef}
      >
        <div className="flex flex-col gap-4">
          <p className="text-ui text-ink-secondary">
            Replace these placeholder cells with real garment measurements in cm
            before launch.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius-control)] border border-line">
            <table className="w-full min-w-[260px] text-left text-ui">
              <thead className="bg-surface text-ink">
                <tr>
                  <th className="px-4 py-3 font-semibold">Age label</th>
                  <th className="px-4 py-3 font-semibold">Chest</th>
                  <th className="px-4 py-3 font-semibold">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {placeholderSizeRows.map((row) => (
                  <tr key={row.stage}>
                    <td className="px-4 py-3 font-medium text-ink">{row.stage}</td>
                    <td className="px-4 py-3 text-ink-secondary">{row.chest}</td>
                    <td className="px-4 py-3 text-ink-secondary">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </BottomSheet>
    </>
  );
}

export function RecentlyViewedStrip({ currentId }: { currentId: string }) {
  const { recordViewed, recentlyViewedProducts, hydrated } = useShop();

  useEffect(() => {
    if (!hydrated) return;
    recordViewed(currentId);
  }, [currentId, hydrated, recordViewed]);

  const items = recentlyViewedProducts.filter((p) => p.id !== currentId).slice(0, 4);
  if (!hydrated || items.length === 0) return null;

  return (
    <section className="flex flex-col gap-6 border-t-2 border-dashed border-line pt-12">
      <h2 className="font-display text-2xl font-medium text-ink">
        Recently viewed
      </h2>
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item.id} product={item} compactMobile enableMorph={false} />
        ))}
      </div>
    </section>
  );
}
