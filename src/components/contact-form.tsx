"use client";

import { useState } from "react";
import { contactFormSchema } from "@/lib/schemas";
import { Field, Input, Textarea } from "@/components/ui/input";
import {
  ErrorShake,
  ProgressButton,
  SuccessTick,
  type ProgressButtonStatus,
} from "@/components/motion";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [errorKey, setErrorKey] = useState(0);
  const [status, setStatus] = useState<ProgressButtonStatus>("idle");
  const [sentNote, setSentNote] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse({ name, phoneOrEmail, message });
    if (!parsed.success) {
      const first = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      setError(first ?? "Please check the form fields.");
      setErrorKey((k) => k + 1);
      return;
    }

    setError(undefined);
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Could not send your message.");
        setErrorKey((k) => k + 1);
        setTimeout(() => setStatus("idle"), 1400);
        return;
      }
      setStatus("success");
      setSentNote(data.message ?? "Message received in test mode.");
      setName("");
      setPhoneOrEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("Network issue while sending. Please try again.");
      setErrorKey((k) => k + 1);
      setTimeout(() => setStatus("idle"), 1400);
    }
  }

  if (sentNote) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-8 text-center">
        <SuccessTick label="Message received" />
        <h2 className="font-display text-xl font-medium text-ink">
          Thanks for writing
        </h2>
        <p className="max-w-[44ch] text-base text-ink-secondary">{sentNote}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8"
    >
      <Field id="ct-name" label="Your name" required>
        <Input
          id="ct-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
      </Field>
      <Field id="ct-reach" label="Phone or email" required>
        <Input
          id="ct-reach"
          value={phoneOrEmail}
          onChange={(e) => setPhoneOrEmail(e.target.value)}
          placeholder="+91 98000 00000 or email"
        />
      </Field>
      <Field id="ct-msg" label="Message" required>
        <Textarea
          id="ct-msg"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
        />
      </Field>

      <ErrorShake error={error} errorKey={errorKey} id="ct-error" />

      <div>
        <ProgressButton
          type="submit"
          size="lg"
          status={status}
          idleLabel="Send message"
          loadingLabel="Sending"
          successLabel="Sent"
        />
      </div>
    </form>
  );
}
