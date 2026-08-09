import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

// Official H|G mark (client, 2026-07-18) — serif letters split by a tall bar
export default async function Icon() {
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
          alignItems: "center",
          justifyContent: "center",
          background: "#F5F5F7",
          color: "#141414",
          fontFamily: "Cormorant Garamond",
          fontSize: 54,
        }}
      >
        <div style={{ display: "flex", paddingRight: 7 }}>H</div>
        <div style={{ display: "flex", width: 2, height: 74, background: "#141414" }} />
        <div style={{ display: "flex", paddingLeft: 7 }}>G</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cormorant Garamond", data: cormorant, weight: 500, style: "normal" }],
    }
  );
}
