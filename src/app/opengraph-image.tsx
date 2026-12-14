import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Iron Legends — Archive of Strength";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#111111",
        color: "#f2efe6",
        fontFamily: "Arial",
      }}>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#c5322a" }}>IRON LEGENDS</div>
        <div style={{ marginTop: 32, fontSize: 92, fontWeight: 900, lineHeight: 1 }}>ARCHIVE OF STRENGTH</div>
        <div style={{ marginTop: 28, fontSize: 24, color: "#b7b3a9" }}>BODYBUILDING · ATHLETES · TRAINING HISTORY</div>
      </div>
    ),
    size
  );
}
