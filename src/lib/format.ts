import { shopConfig } from "@/config/shop";

const inrFormatter = new Intl.NumberFormat(shopConfig.locale, {
  style: "currency",
  currency: shopConfig.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inrFormatter.format(amount);
}
