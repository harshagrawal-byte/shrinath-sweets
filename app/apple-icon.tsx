import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#7A1F2B" }}>
        <div
          style={{
            width: 150, height: 150, borderRadius: 75, border: "6px dashed #F4B81C",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#F4B81C", fontSize: 96, fontWeight: 700, fontFamily: "serif",
          }}
        >
          S
        </div>
      </div>
    ),
    size
  );
}
