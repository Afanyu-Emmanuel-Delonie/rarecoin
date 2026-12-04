import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Rarecoin (RARE): Own the Rare. Shape the Future.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(join(process.cwd(), "public/rare-3.png"), "base64");
  const logoSrc = `data:image/png;base64,${logoData}`;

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
          gap: 28,
          background: "#08090D",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(212,175,55,0.16) 0%, rgba(8,9,13,0) 45%), radial-gradient(circle at 85% 85%, rgba(212,175,55,0.12) 0%, rgba(8,9,13,0) 50%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={180} height={180} alt="" style={{ borderRadius: 36 }} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontSize: 88, fontWeight: 700, color: "#FFFFFF", letterSpacing: -2 }}>Rarecoin</span>
          <span style={{ fontSize: 44, fontWeight: 700, color: "#D4AF37" }}>RARE</span>
        </div>
        <span style={{ fontSize: 30, color: "rgba(255,255,255,0.55)", maxWidth: 820, textAlign: "center" }}>
          Fixed-supply, fair-launch token on Solana — no presale, no team allocation
        </span>
      </div>
    ),
    { ...size }
  );
}
