import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#fafaf9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6b6b66",
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            marginTop: 24,
            color: "#171717",
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 32, marginTop: 16, color: "#6b6b66" }}>
          {siteConfig.role}
        </div>
        <div
          style={{
            marginTop: 48,
            width: 120,
            height: 6,
            backgroundColor: "#b5502b",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
