import { ImageResponse } from "next/og";

export const alt = "Shrinath Sweets & Farsan, Dahod: fresh farsan, namkeen and sweets";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const dots = Array.from({ length: 40 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#FBF4E6" }}>
        <div style={{ display: "flex", height: 28, background: "#7A1F2B", alignItems: "center", justifyContent: "space-around" }}>
          {dots.map((_, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: "#F4B81C" }} />
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 80px", gap: 60 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 28, letterSpacing: 6, color: "#A8560A", fontWeight: 700 }}>GOVINDNAGAR · DAHOD</div>
            <div style={{ fontSize: 88, fontWeight: 900, color: "#7A1F2B", lineHeight: 1.05, marginTop: 16, fontFamily: "serif" }}>
              Shrinath Sweets &amp; Farsan
            </div>
            <div style={{ fontSize: 34, color: "#2B1A12", marginTop: 24 }}>
              Kachori · Samosa · Bhajiya · Jalebi · Namkeen · Catering
            </div>
            <div style={{ display: "flex", marginTop: 36 }}>
              <div style={{ background: "#7A1F2B", color: "#fff", fontSize: 32, fontWeight: 700, padding: "14px 32px", borderRadius: 999 }}>
                Call 094275 33300
              </div>
            </div>
          </div>
          <div style={{ width: 300, height: 300, borderRadius: 150, background: "#D9A532", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 240, height: 240, borderRadius: 120, background: "#7A1F2B", border: "8px dashed #F4B81C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 140, color: "#F4B81C", fontWeight: 700, fontFamily: "serif" }}>
              S
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
