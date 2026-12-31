import type { MetadataRoute } from "next";
import { shopConfig } from "@/config/shop";

export default function robots(): MetadataRoute.Robots {
  const base = shopConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/checkout", "/order/", "/cart", "/wishlist", "/directions", "/styleguide"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
