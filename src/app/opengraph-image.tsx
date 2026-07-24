import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAFAFA",
          color: "#111111",
          padding: "72px",
          fontFamily: "Geist Mono, monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.18em",
            fontWeight: 600,
          }}
        >
          AJI
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.1 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 28, color: "#666666", maxWidth: 820 }}>
            Senior Frontend Developer · React Native · Full Stack JavaScript
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#666666" }}>
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
