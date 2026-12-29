import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Plain-language draft privacy policy for confirmation before launch.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy"
      summary="Plain-language placeholder. Confirm legal wording and data retention before accepting real orders."
      sections={[
        {
          heading: "What is stored right now",
          body: "In this preview build, cart items, saved wishlist items, and test orders stay in your browser storage and temporary server memory.",
        },
        {
          heading: "Future live store",
          body: "When Supabase and Razorpay are connected in Phase 7, this page will explain exactly what order and payment details are collected and how to request deletion.",
        },
      ]}
    />
  );
}
