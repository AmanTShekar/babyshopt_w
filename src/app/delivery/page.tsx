import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Delivery",
  description: "Plain-language draft delivery information for confirmation before launch.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <PolicyLayout
      title="Delivery"
      summary="Plain-language placeholder. Confirm dispatch days, courier partners, and real charges before launch."
      sections={[
        {
          heading: "Dispatch timing",
          body: "Real same-day or next-day dispatch cutoffs will be added here only once fulfillment times are confirmed.",
        },
        {
          heading: "Delivery fees",
          body: "Shipping rates and any free-delivery threshold will be listed clearly in checkout before you pay.",
        },
        {
          heading: "Order tracking",
          body: "Once shipped, tracking details will connect through the Track order page.",
        },
      ]}
    />
  );
}
