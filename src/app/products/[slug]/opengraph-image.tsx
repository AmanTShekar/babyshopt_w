import { ImageResponse } from "next/og";
import { getProductBySlug } from "@/data/catalog";
import { formatPrice } from "@/lib/format";
import { shopConfig } from "@/config/shop";

export const alt = "Product preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  const bg =
    product?.categoryTone === "blush"
      ? "linear-gradient(135deg, #fdf3f4 0%, #f1f3fc 100%)"
      : product?.categoryTone === "butter"
        ? "linear-gradient(135deg, #fef9ec 0%, #f1f3fc 100%)"
        : "linear-gradient(135deg, #f8f9fe 0%, #e7ecfa 100%)";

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
          {`${shopConfig.name} · ${product?.categoryLabel ?? "Essential"}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
          <span style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.08 }}>
            {product?.name ?? shopConfig.name}
          </span>
          <span style={{ fontSize: "32px", color: "#3d4973" }}>
            {product ? `${formatPrice(product.price)} · ${product.ageLabel}` : shopConfig.tagline}
          </span>
        </div>
        <div style={{ display: "flex", fontSize: "24px", color: "#3d4973" }}>
          {product?.shortDescription ?? shopConfig.description}
        </div>
      </div>
    ),
    size,
  );
}
