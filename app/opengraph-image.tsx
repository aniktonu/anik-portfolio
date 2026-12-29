import { ImageResponse } from "next/og";

export const alt = "Anik Hasan Ahmed. I design it, then I build it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1d4fd7", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34 }}>Anik Hasan Ahmed, UI/UX designer and web developer</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 140, lineHeight: 1, letterSpacing: -6 }}>
          <span>I design it,</span>
          <span>then I build it.</span>
        </div>
      </div>
    ),
    size,
  );
}
