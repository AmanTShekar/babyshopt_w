import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Terms",
  description: "Plain-language draft terms of use for confirmation before launch.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms"
      summary="Plain-language placeholder. Confirm governing law, pricing accuracy, and cancellation terms before launch."
      sections={[
        {
          heading: "Preview notice",
          body: "All products, prices, and checkout steps on this preview are placeholders for design approval. No real contracts or payments are created.",
        },
        {
          heading: "Pricing and availability",
          body: "When live, prices are shown in INR (₹) and re-verified on the server before payment is accepted.",
        },
      ]}
    />
  );
}
