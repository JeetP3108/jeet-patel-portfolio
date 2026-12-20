import { ImageResponse } from "next/og";

export const alt = "Jeet Patel — AI / Agentic Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px",
          background: "#060608",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#22d3ee" }}>
          JP.
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, letterSpacing: 6 }}>JEET</div>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, letterSpacing: 6, color: "transparent", WebkitTextStroke: "2px #fafafa" }}>
            PATEL
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#d4d4d8" }}>
          AI & Agentic Systems · Full-Stack AI · Forward Deployed
        </div>
      </div>
    ),
    size,
  );
}
