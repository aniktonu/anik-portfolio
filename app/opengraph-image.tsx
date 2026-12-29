import { ImageResponse } from "next/og";

export const alt = "Anik Hasan Ahmed, UI/UX Designer and Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#17181b", color: "#f3f2ee", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34 }}>UI/UX Designer and Web Developer</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 140, lineHeight: 1, letterSpacing: -6 }}>
          <span>Anik Hasan</span>
          <span>Ahmed</span>
        </div>
      </div>
    ),
    size,
  );
}
