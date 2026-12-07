import { ImageResponse } from "next/og";

export const alt = "Christopher Moy: strategy and analytics professional";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          borderLeft: "24px solid #0F766E",
          color: "#111827",
        }}
      >
        <div style={{ fontSize: 30, color: "#0F766E", letterSpacing: 2, textTransform: "uppercase" }}>
          Christopher Moy
        </div>
        <div style={{ fontSize: 64, lineHeight: 1.1, maxWidth: 980 }}>
          Turning complex business needs into human-centric technology solutions.
        </div>
        <div style={{ fontSize: 28, color: "#4B5563" }}>
          Strategy and analytics · Former EY technology consultant · NYU MS Management and Analytics
        </div>
      </div>
    ),
    size,
  );
}
