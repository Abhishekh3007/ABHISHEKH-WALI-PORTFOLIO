import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { USER } from "@/features/profile/data/user";

export async function createPortfolioImage(title?: string | null) {
  const font = await readFile(
    join(process.cwd(), "src/assets/fonts/Roboto-Medium.ttf")
  );
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 64,
          background: "#f5f3ee",
          color: "#252622",
          fontFamily: "Roboto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
          }}
        >
          <span>Abhishek Wali / Portfolio</span>
          <span style={{ color: "#a53d28" }}>Systems & perspectives</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title ? 76 : 116,
            lineHeight: 1.05,
            letterSpacing: -5,
            maxWidth: 1000,
          }}
        >
          {title || USER.displayName}
          <span style={{ color: "#a53d28" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "1px solid #d5d3cb",
            paddingTop: 28,
            justifyContent: "space-between",
            fontSize: 24,
          }}
        >
          <span>{USER.jobTitle} / Full-stack developer</span>
          <span>Belgaum, India</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Roboto", data: font, weight: 500 }],
    }
  );
}
