import type { Metadata } from "next";
import { LiquidRoute } from "@/components/liquid-route";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export function PolicyLayout({
  title,
  summary,
  sections,
}: {
  title: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
}) {
  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex max-w-3xl flex-col gap-8">
        <header className="flex flex-col items-start gap-3">
          <Badge tone="surface">Draft · Confirm details before launch</Badge>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="text-base text-ink-secondary">{summary}</p>
        </header>

        <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-surface-elevated p-6 sm:p-8">
          {sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-2">
              <h2 className="font-display text-xl font-medium text-ink">
                {section.heading}
              </h2>
              <p className="max-w-[65ch] text-base text-ink-secondary">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="secondary">
            Questions? Contact us
          </ButtonLink>
          <ButtonLink href="/shop" variant="soft">
            Browse shop
          </ButtonLink>
        </div>
      </div>
      </main>
    </LiquidRoute>
  );
}

export const metadata: Metadata = {
  title: "Policy template",
};
