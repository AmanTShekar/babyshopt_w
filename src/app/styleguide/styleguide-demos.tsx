"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import {
  Checkbox,
  Field,
  Input,
  RadioOption,
  SearchInput,
  Select,
  Textarea,
} from "@/components/ui/input";

export function ButtonLoadingDemo() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function triggerLoading() {
    setLoading(true);
    setStatus("Showing loading state.");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setLoading(false);
      setStatus("Ready again.");
    }, 1400);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        loading={loading}
        loadingLabel="Saving..."
        onClick={triggerLoading}
      >
        Test loading
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
      <span className="text-ui text-ink-secondary" aria-live="polite">
        {status || "Tap to preview a 1.4s loading state."}
      </span>
    </div>
  );
}

const demoChips = [
  { id: "all", label: "All items", tone: "default" as const },
  { id: "sleep", label: "Sleep", tone: "default" as const },
  { id: "wear", label: "Soft wear", tone: "blush" as const },
  { id: "swaddle", label: "Swaddles", tone: "butter" as const },
  { id: "bath", label: "Bath", tone: "default" as const },
  { id: "gifts", label: "Gifts", tone: "default" as const },
];

export function ChipRowDemo() {
  const [active, setActive] = useState("all");

  return (
    <div className="flex flex-col gap-3">
      <div
        role="group"
        aria-label="Sample category filter chips"
        className="-mx-2 flex gap-2.5 overflow-x-auto px-2 py-2.5"
      >
        {demoChips.map((chip) => (
          <Chip
            key={chip.id}
            tone={chip.tone}
            selected={active === chip.id}
            onClick={() => setActive(chip.id)}
          >
            {chip.label}
          </Chip>
        ))}
      </div>
      <p className="text-ui text-ink-secondary">
        Selected filter:{" "}
        <span className="font-semibold text-ink">
          {demoChips.find((c) => c.id === active)?.label}
        </span>{" "}
        (chip rows may scroll sideways on narrow screens).
      </p>
    </div>
  );
}

const selectOptions = [
  { value: "standard", label: "Standard delivery (placeholder)" },
  { value: "express", label: "Faster delivery (placeholder)" },
  { value: "pickup", label: "Store pickup (if available)" },
];

export function InputGalleryDemo() {
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState("standard");
  const [notes, setNotes] = useState("");
  const [giftWrap, setGiftWrap] = useState(true);
  const [payment, setPayment] = useState("upi");
  const [submittedMsg, setSubmittedMsg] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setNameError("Please enter a name to test validation.");
      setSubmittedMsg("");
      return;
    }
    setNameError(undefined);
    setSubmittedMsg("Sample form passed validation. No data was sent.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field
          id="sg-search"
          label="Search"
          hint="Includes a 44px clear button when text is entered."
        >
          <SearchInput
            id="sg-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            placeholder="Search blankets, caps..."
            aria-describedby="sg-search-hint"
          />
        </Field>

        <Field
          id="sg-name"
          label="Parent name"
          required
          error={nameError}
          hint="Leave blank and press Check form to see error styling."
        >
          <Input
            id="sg-name"
            name="parentName"
            autoComplete="name"
            value={name}
            invalid={Boolean(nameError)}
            aria-describedby={nameError ? "sg-name-error" : "sg-name-hint"}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError && e.target.value.trim()) setNameError(undefined);
            }}
            placeholder="Enter your name"
          />
        </Field>

        <Field
          id="sg-phone"
          label="Phone number"
          hint="Numeric keyboard on mobile devices."
        >
          <Input
            id="sg-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98000 00000"
            aria-describedby="sg-phone-hint"
          />
        </Field>

        <Field id="sg-delivery" label="Delivery option">
          <Select
            id="sg-delivery"
            value={delivery}
            onChange={(e) => setDelivery(e.target.value)}
            options={selectOptions}
          />
        </Field>
      </div>

      <Field
        id="sg-notes"
        label="Gift note"
        hint="Optional message shown in checkout later."
      >
        <Textarea
          id="sg-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write a short note"
          aria-describedby="sg-notes-hint"
        />
      </Field>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field
          id="sg-disabled"
          label="Disabled field"
          hint="Read-only preview while an order is locked."
        >
          <Input
            id="sg-disabled"
            value="Confirmed order value"
            disabled
            aria-describedby="sg-disabled-hint"
          />
        </Field>

        <Field
          id="sg-error-static"
          label="Error state preview"
          error="Enter a 6-digit PIN code to continue."
        >
          <Input
            id="sg-error-static"
            defaultValue="560"
            inputMode="numeric"
            invalid
            aria-describedby="sg-error-static-error"
          />
        </Field>
      </div>

      <div className="flex flex-col gap-5 border-t border-line pt-6">
        <Checkbox
          id="sg-gift"
          checked={giftWrap}
          onChange={(e) => setGiftWrap(e.target.checked)}
          label="Keep this order ready for gifting"
          description="Simple cloth pouch option to confirm before launch."
        />

        <fieldset className="flex flex-col gap-3">
          <legend className="text-ui font-semibold text-ink">
            Payment choice preview
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <RadioOption
              id="sg-pay-upi"
              name="sg-payment"
              value="upi"
              checked={payment === "upi"}
              onChange={(e) => setPayment(e.target.value)}
              label="UPI"
              description="Fast phone payment"
            />
            <RadioOption
              id="sg-pay-card"
              name="sg-payment"
              value="card"
              checked={payment === "card"}
              onChange={(e) => setPayment(e.target.value)}
              label="Card"
              description="Credit or debit"
            />
            <RadioOption
              id="sg-pay-cod"
              name="sg-payment"
              value="cod"
              checked={payment === "cod"}
              onChange={(e) => setPayment(e.target.value)}
              label="Cash on delivery"
              description="Confirm availability"
            />
          </div>
        </fieldset>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit">
          <span>Check form</span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Button>
        {submittedMsg && (
          <p className="text-ui font-semibold text-ink" aria-live="polite">
            {submittedMsg}
          </p>
        )}
      </div>
    </form>
  );
}

export function MotionSampleDemo() {
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg font-medium text-ink">
            Soft motion preview
          </h3>
          <p className="text-ui text-ink-secondary">
            Only transform and opacity animate, using cubic-bezier(0.22, 1, 0.36, 1).
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => setPulseKey((prev) => prev + 1)}
        >
          <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Replay</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Tap feel", meta: "180ms press scale" },
          { label: "Reveal slide", meta: "480ms ease-soft" },
          { label: "Card lift", meta: "Hover on desktop" },
        ].map((item, index) => (
          <motion.div
            key={`${item.label}-${pulseKey}`}
            initial={{ opacity: 0.72, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-[var(--radius-md)] border border-line bg-surface px-4 py-4"
          >
            <p className="font-display text-base font-medium text-ink">
              {item.label}
            </p>
            <p className="text-ui text-ink-secondary">{item.meta}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
