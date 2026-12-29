import { ImageResponse } from "next/og";
import { shopConfig } from "@/config/shop";

export const alt = `${shopConfig.name}: ${shopConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(135deg, #f8f9fe 0%, #eef1fc 60%, #e4e9fa 100%)",
          color: "#1e2849",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#4156b2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            L
          </div>
          <span style={{ fontSize: "32px", fontWeight: 700 }}>{shopConfig.name}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <span style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05 }}>
            {shopConfig.tagline}
          </span>
          <span style={{ fontSize: "30px", color: "#3d4973" }}>
            {shopConfig.description}
          </span>
        </div>

        <div style={{ display: "flex", fontSize: "24px", color: "#3d4973" }}>
          {`${shopConfig.country} · Prices in ₹`}
        </div>
      </div>
    ),
    size,
  );
}
