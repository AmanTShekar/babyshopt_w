export const shopConfig = {
  name: "Little Nest",
  tagline: "Soft things for small beginnings.",
  description:
    "Calm, soft baby essentials in India. Thoughtfully chosen pieces for early days.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://littlenest.example",
  locale: "en-IN",
  currency: "INR",
  country: "India",
  /** Placeholders to confirm before launch. */
  contact: {
    phoneDisplay: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    whatsappNumber: "910000000000",
    whatsappMessage: "Hello! I have a question about an item on Little Nest.",
    email: "hello@littlenest.example",
    addressLine: "Address pending confirmation",
    city: "Bengaluru, India (placeholder)",
    hours: "Hours pending confirmation",
  },
  /**
   * Free delivery meter stays hidden in the real cart until a true threshold is confirmed.
   * Set to a real ₹ amount (for example, 1499) only if the shop genuinely offers free delivery above it.
   */
  freeDeliveryThreshold: null as number | null,
  /**
   * Placeholder flat shipping note used only in test-mode checkout preview.
   * Confirm real delivery charges and timelines before launch.
   */
  testModeShippingFlat: 0,
  isPlaceholderBrand: true,
} as const;

export function getWhatsappUrl(message?: string): string {
  const text = encodeURIComponent(message ?? shopConfig.contact.whatsappMessage);
  return `https://wa.me/${shopConfig.contact.whatsappNumber}?text=${text}`;
}

export type ShopConfig = typeof shopConfig;
