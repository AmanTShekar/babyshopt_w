import type { MetadataRoute } from "next";
import { shopConfig } from "@/config/shop";
import { categories, products } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = shopConfig.siteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/shop",
    "/search",
    "/about",
    "/contact",
    "/track",
    "/delivery",
    "/returns",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...categories.map((cat) => ({
      url: `${base}/shop/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
