import type { MetadataRoute } from "next";
import { shopConfig } from "@/config/shop";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: shopConfig.name,
    short_name: shopConfig.name,
    description: shopConfig.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f9fe",
    theme_color: "#f8f9fe",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
