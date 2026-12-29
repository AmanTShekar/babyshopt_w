"use client";

import { Button, ButtonLink } from "@/components/ui/button";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="bg-soft-page flex flex-1 items-center py-16">
      <div className="container-nest max-w-2xl">
        <SleepingBearEmpty
          title="Something bumped into a snag"
          description="You can try reloading this view or head back to the shop."
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={reset}>Try again</Button>
              <ButtonLink href="/shop" variant="secondary">
                Browse shop
              </ButtonLink>
            </div>
          }
        />
      </div>
    </main>
  );
}
