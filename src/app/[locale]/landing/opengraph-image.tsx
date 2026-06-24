import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Yanchar Mega Tahlil — Retail CRM + POS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #111827 50%, #0a0a0f 100%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(245,158,11,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />

        {/* Glow */}
        <div style={{
          position: "absolute",
          width: 600, height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
        }} />

        {/* Logo */}
        <div style={{
          display: "flex", alignItems: "center", gap: 16,
          marginBottom: 32,
        }}>
          <div style={{
            width: 64, height: 64,
            borderRadius: 16,
            background: "#f59e0b",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 40px rgba(245,158,11,0.5)",
          }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M19 3L9 17h7.5L14 29l13-16h-7.5L19 3z" fill="#000"/>
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#fff", fontSize: 36, fontWeight: 800, lineHeight: 1 }}>Yanchar</span>
            <span style={{ color: "#f59e0b", fontSize: 13, letterSpacing: 4, textTransform: "uppercase", marginTop: 4 }}>
              MEGA TAHLIL
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{
          color: "#fff", fontSize: 52, fontWeight: 800,
          textAlign: "center", lineHeight: 1.15,
          maxWidth: 800, marginBottom: 20,
        }}>
          Do&apos;koningizni{" "}
          <span style={{ color: "#f59e0b" }}>raqamli</span>{" "}
          boshqaring
        </div>

        {/* Sub */}
        <div style={{ color: "#94a3b8", fontSize: 22, textAlign: "center", maxWidth: 640, marginBottom: 40 }}>
          CRM · POS Terminal · Ombor · Hisobotlar · Ko&apos;p filial
        </div>

        {/* Badges */}
        <div style={{ display: "flex", gap: 12 }}>
          {["500+ Do'kon", "14 kun bepul", "3 til"].map((badge) => (
            <div key={badge} style={{
              padding: "8px 20px",
              borderRadius: 100,
              border: "1px solid rgba(245,158,11,0.3)",
              background: "rgba(245,158,11,0.1)",
              color: "#f59e0b",
              fontSize: 16, fontWeight: 600,
            }}>
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
