import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Shrinath Sweets & Farsan, Dahod: fresh farsan, namkeen and sweets";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-shrinath-english.jpg"));
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;
  const dots = Array.from({ length: 40 });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#FBF4E6" }}>
        <div style={{ display: "flex", height: 28, background: "#7A1F2B", alignItems: "center", justifyContent: "space-around" }}>
          {dots.map((_, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: "#F4B81C" }} />
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={640} height={286} style={{ borderRadius: 24 }} alt="" />
          <div style={{ fontSize: 34, color: "#2B1A12", marginTop: 34 }}>
            Kachori · Samosa · Bhajiya · Jalebi · Namkeen · Catering
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 22, gap: 24 }}>
            <div style={{ fontSize: 28, color: "#A8560A", fontWeight: 700, letterSpacing: 4 }}>GOVINDNAGAR · DAHOD</div>
            <div style={{ background: "#7A1F2B", color: "#fff", fontSize: 30, fontWeight: 700, padding: "10px 28px", borderRadius: 999 }}>
              Call 094275 33300
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
