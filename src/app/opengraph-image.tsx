import { ImageResponse } from "next/og";
export const alt =
  "JVS dev — Seu negócio merece uma presença digital à altura.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 70,
        background: "#101010",
        color: "#f5f5f5",
        fontFamily: "sans-serif",
        borderBottom: "12px solid #f97316",
      }}
    >
      <div style={{ display: "flex", fontSize: 45, fontWeight: 700 }}>
        JVS<span style={{ color: "#f97316", marginLeft: 10 }}>dev</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 66,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        <span>Seu negócio merece uma</span>
        <span>
          presença digital <span style={{ color: "#f97316" }}>à altura.</span>
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 21, color: "#a1a1aa" }}>
        Caraguatatuba, SP — Atendimento em todo o Brasil.
      </div>
    </div>,
    size,
  );
}
