import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Hagers — Quiet Luxury. Built for the Everyday.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const cormorant = await readFile(
    join(process.cwd(), "src/assets/CormorantGaramond-Medium.ttf")
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#F5F5F7",
          padding: "0 96px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 44 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#141414",
              fontFamily: "Cormorant Garamond",
              fontSize: 58,
            }}
          >
            <div style={{ display: "flex", paddingRight: 9 }}>H</div>
            <div style={{ display: "flex", width: 2, height: 80, background: "#141414" }} />
            <div style={{ display: "flex", paddingLeft: 9 }}>G</div>
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 12,
              color: "#141414",
              display: "flex",
            }}
          >
            HAGERS
          </div>
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: -3,
            color: "#141414",
            maxWidth: 900,
            display: "flex",
            marginBottom: 36,
          }}
        >
          Quiet luxury. Built for the everyday.
        </div>
        <div style={{ fontSize: 28, color: "#6B6E4F", display: "flex" }}>
          Oversized essentials · Unisex · ₹1,099–2,499
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant Garamond", data: cormorant, weight: 500, style: "normal" }],
    }
  );
}
