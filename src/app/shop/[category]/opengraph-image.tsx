import { ImageResponse } from "next/og";
import { getCategoryBySlug } from "@/data/catalog";
import { shopConfig } from "@/config/shop";

export const alt = "Category preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const info = getCategoryBySlug(category);

  const bg =
    info?.tone === "blush"
      ? "linear-gradient(135deg, #fdf3f4 0%, #f9e8ea 100%)"
      : info?.tone === "butter"
        ? "linear-gradient(135deg, #fef9ec 0%, #f9f0d7 100%)"
        : "linear-gradient(135deg, #f8f9fe 0%, #e9eefb 100%)";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: bg,
          color: "#1e2849",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: "28px", fontWeight: 700, color: "#4156b2" }}>
          {`${shopConfig.name} · Category`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
          <span style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.06 }}>
            {info?.name ?? "Shop"}
          </span>
          <span style={{ fontSize: "30px", color: "#3d4973" }}>
            {info?.description ?? shopConfig.tagline}
          </span>
        </div>
        <div style={{ display: "flex", fontSize: "24px", color: "#3d4973" }}>
          {shopConfig.tagline}
        </div>
      </div>
    ),
    size,
  );
}
