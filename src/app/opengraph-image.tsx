import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iron Legends â€” the archive of strength";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(145deg, #141413 0%, #080808 55%, #0f0d0c 100%)",
          padding: "64px 72px",
          color: "#f2efe6",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 18, letterSpacing: 6, color: "#93938b" }}>
          <span>IRON LEGENDS / EST. 2026</span>
          <span>ARCHIVE OF STRENGTH</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 176, fontWeight: 900, lineHeight: 0.82, letterSpacing: -8 }}>
            IRON LEGENDS
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center", marginTop: 18 }}>
            <div style={{ width: 80, height: 2, background: "#c5322a" }} />
            <span style={{ fontSize: 24, letterSpacing: 6, color: "#c9c5ba" }}>BUILT BY DISCIPLINE. REMEMBERED FOREVER.</span>
          </div>
        </div>¶»§q«^