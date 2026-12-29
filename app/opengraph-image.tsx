import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Unofficial Salesforce Certified Revenue Management Consultant study site (Rev-Con-201)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const badge = readFileSync(join(process.cwd(), "public/badge.png"));
  const src = `data:image/png;base64,${badge.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#280F8F",
          color: "#ffffff",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#F9C002",
            }}
          >
            Unofficial study site · Rev-Con-201
          </div>
          <div style={{ fontSize: 56, lineHeight: 1.1, fontWeight: 700 }}>
            Salesforce Certified Revenue Management Consultant
          </div>
          <div style={{ fontSize: 28, color: "#d9d2f5" }}>
            Study guide and four original 60-question mock exams
          </div>
          <div style={{ fontSize: 22, color: "#c9c0ea" }}>
            Not affiliated with Salesforce · Original questions only
          </div>
        </div>
        <img src={src} width={280} height={280} alt="" />
      </div>
    ),
    size,
  );
}
