"use client";

import { useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useShop } from "@/components/shop-provider";
import {
  BottomSheet,
  CardStack,
  CribMobileLoader,
  DeliveryMeter,
  ErrorShake,
  HoldToConfirm,
  LiquidHeart,
  MagneticButton,
  OriginMenu,
  ProgressButton,
  RollingPrice,
  SearchExpand,
  SkeletonHandoff,
  SleepingBearEmpty,
  SuccessTick,
  TabPillGlide,
  ToggleSquash,
  type ProgressButtonStatus,
} from "@/components/motion";

export function InteractionsShowcase() {
  const { pushToast } = useShop();
  const [toggleOn, setToggleOn] = useState(true);
  const [holdCount, setHoldCount] = useState(0);
  const [tab, setTab] = useState("0-3");
  const [sortVal, setSortVal] = useState("featured");
  const [heartSaved, setHeartSaved] = useState(false);
  const [priceDemo, setPriceDemo] = useState(1290);
  const [meterSubtotal, setMeterSubtotal] = useState(890);
  const [btnStatus, setBtnStatus] = useState<ProgressButtonStatus>("idle");
  const [skeletonLoading, setSkeletonLoading] = useState(false);
  const [errorKey, setErrorKey] = useState(0);
  const [demoError, setDemoError] = useState<string | undefined>(undefined);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showTick, setShowTick] = useState(true);
  const [searchEcho, setSearchEcho] = useState("");
  const sheetTriggerRef = useRef<HTMLButtonElement | null>(null);
  const errorInputRef = useRef<HTMLInputElement | null>(null);

  function runProgressDemo() {
    setBtnStatus("loading");
    setTimeout(() => setBtnStatus("success"), 900);
    setTimeout(() => setBtnStatus("idle"), 2300);
  }

  function runSkeletonDemo() {
    setSkeletonLoading(true);
    setTimeout(() => setSkeletonLoading(false), 1100);
  }

  function triggerErrorShake() {
    setDemoError("Enter a 6-digit PIN code (for example 560001).");
    setErrorKey((k) => k + 1);
    errorInputRef.current?.focus();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Toggle squash */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">Toggle squash</h3>
          <ToggleSquash
            id="sg-toggle-squash"
            checked={toggleOn}
            onChange={setToggleOn}
            label="Gift pouch"
            description="Knob stretches while moving and settles with a gentle squash."
          />
        </div>

        {/* Hold to confirm */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-medium text-ink">Hold to confirm</h3>
            <p className="text-ui text-ink-secondary">
              900ms fill with plain confirm fallback. Confirmed {holdCount} times.
            </p>
          </div>
          <HoldToConfirm
            label="Hold to clear"
            plainFallbackLabel="Or tap"
            onConfirm={() => setHoldCount((c) => c + 1)}
          />
        </div>

        {/* Magnetic button */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-medium text-ink">Magnetic button</h3>
            <p className="text-ui text-ink-secondary">
              Hero CTA only. Follows mouse by at most 6px; tap area never moves.
            </p>
          </div>
          <div>
            <MagneticButton>
              <Button>Hover gently</Button>
            </MagneticButton>
          </div>
        </div>

        {/* Tab pill glide */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">Tab pill glide</h3>
          <TabPillGlide
            layoutId="sg-glide-pill"
            ariaLabel="Style guide age tab glide"
            value={tab}
            onChange={setTab}
            items={[
              { id: "0-3", label: "0–3m" },
              { id: "3-6", label: "3–6m" },
              { id: "6-12", label: "6–12m" },
              { id: "12-24", label: "12–24m" },
            ]}
          />
        </div>

        {/* Progress button + Blocks loader */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-medium text-ink">
              Button to progress (blocks loader)
            </h3>
            <p className="text-ui text-ink-secondary">
              Fixed width, blocks double taps, loader waits 200ms.
            </p>
          </div>
          <div>
            <ProgressButton
              status={btnStatus}
              idleLabel="Test action"
              loadingLabel="Saving"
              successLabel="Saved"
              onClick={runProgressDemo}
            />
          </div>
        </div>

        {/* Origin menu & Search expand */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">
            Origin menu & search expand
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <OriginMenu
              label="Sort"
              value={sortVal}
              onChange={setSortVal}
              align="left"
              options={[
                { value: "featured", label: "Featured" },
                { value: "new", label: "New in" },
                { value: "price-asc", label: "Price: low to high" },
                { value: "price-desc", label: "Price: high to low" },
              ]}
            />
            <SearchExpand onSubmit={(q) => setSearchEcho(q)} />
          </div>
          {searchEcho && (
            <p className="text-ui text-ink-secondary">Last search: {searchEcho}</p>
          )}
        </div>

        {/* Liquid heart & Toast with undo */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">
            Liquid heart & toast with undo
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <LiquidHeart
              saved={heartSaved}
              onToggle={() => setHeartSaved((s) => !s)}
              productName="Sample item"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                pushToast({
                  message: "Sample item removed",
                  undoLabel: "Undo",
                  onUndo: () => {},
                })
              }
            >
              Show undo toast
            </Button>
          </div>
        </div>

        {/* Rolling price */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">Rolling price</h3>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <RollingPrice
              amount={priceDemo}
              className="font-display text-2xl font-medium text-ink"
            />
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPriceDemo((p) => (p === 1290 ? 2180 : 1290))}
              >
                Toggle ₹
              </Button>
            </div>
          </div>
        </div>

        {/* Delivery meter demo */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">
            Delivery meter (demo only)
          </h3>
          <DeliveryMeter
            subtotal={meterSubtotal}
            threshold={1500}
            demoNote="Hidden in live cart until a real free-delivery rule is set in shop.ts."
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="soft"
              size="sm"
              onClick={() => setMeterSubtotal((s) => (s >= 1500 ? 490 : s + 500))}
            >
              Step subtotal
            </Button>
          </div>
        </div>

        {/* Error shake */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">Error shake</h3>
          <ErrorShake error={demoError} errorKey={errorKey} id="sg-shake-error">
            <Input
              ref={errorInputRef}
              defaultValue="560"
              aria-label="Demo PIN code"
              invalid={Boolean(demoError)}
              aria-describedby={demoError ? "sg-shake-error" : undefined}
              onChange={() => setDemoError(undefined)}
            />
          </ErrorShake>
          <div>
            <Button variant="secondary" size="sm" onClick={triggerErrorShake}>
              Trigger shake
            </Button>
          </div>
        </div>

        {/* Skeleton handoff */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-medium text-ink">
              Skeleton handoff
            </h3>
            <Button variant="soft" size="sm" onClick={runSkeletonDemo}>
              Load 1.1s
            </Button>
          </div>
          <SkeletonHandoff
            loading={skeletonLoading}
            skeleton={
              <div className="h-20 w-full animate-pulse rounded-[var(--radius-control)] bg-line" />
            }
          >
            <div className="flex h-20 items-center justify-center rounded-[var(--radius-control)] border border-line bg-surface px-4 text-ui text-ink">
              Same height content ready with no layout jump.
            </div>
          </SkeletonHandoff>
        </div>

        {/* Bottom sheet + Success tick */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
          <h3 className="font-display text-lg font-medium text-ink">
            Bottom sheet & success tick
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              ref={sheetTriggerRef}
              variant="secondary"
              size="sm"
              onClick={() => setSheetOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Open sheet</span>
            </Button>
            <button
              type="button"
              onClick={() => setShowTick((t) => !t)}
              className="cursor-pointer rounded-full"
              aria-label="Replay success tick"
            >
              <SuccessTick key={String(showTick)} label="Success check animation" />
            </button>
          </div>
          <BottomSheet
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            title="Filter demo"
            triggerRef={sheetTriggerRef}
          >
            <p className="text-base text-ink-secondary">
              Swipe down, press Esc, or tap Close to return focus to the button.
            </p>
          </BottomSheet>
        </div>
      </div>

      {/* Card stack + Custom baby loaders */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col items-center justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6">
          <h3 className="font-display text-lg font-medium text-ink">
            Gift set card stack
          </h3>
          <CardStack
            items={[
              { id: "s1", label: "Cap", caption: "Placeholder", tone: "blush" },
              { id: "s2", label: "Wrap", caption: "Placeholder", tone: "butter" },
              { id: "s3", label: "Gift set", caption: "Hover or tap", tone: "default" },
            ]}
          />
        </div>

        <div className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6">
          <h3 className="mb-2 font-display text-lg font-medium text-ink">
            Crib mobile loader
          </h3>
          <CribMobileLoader label="Loading softly..." />
        </div>

        <SleepingBearEmpty
          title="Sleeping bear empty state"
          description="Used for empty carts, search, and wishlist."
        />
      </div>
    </div>
  );
}
