import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Returns",
  description: "Plain-language draft returns information for confirmation before launch.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <PolicyLayout
      title="Returns"
      summary="Plain-language placeholder. Confirm the real return window, condition rules, and refund timeline before launch."
      sections={[
        {
          heading: "Return window",
          body: "Insert the confirmed number of days customers have to request a return or size exchange after delivery.",
        },
        {
          heading: "Condition of items",
          body: "Confirm hygiene guidelines for unused, unwashed baby items and original packaging.",
        },
        {
          heading: "How to start a return",
          body: "Reach out through the Contact page or WhatsApp with your order number and phone number.",
        },
      ]}
    />
  );
}
