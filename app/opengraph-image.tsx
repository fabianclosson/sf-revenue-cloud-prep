import { ImageResponse } from "next/og";

export const alt = "Rev-Con-201 Prep — unofficial Agentforce Revenue Management Consultant study site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#102027",
          color: "#f4f0e8",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#3dbeb8" }}>
          Unofficial study site · Rev-Con-201
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, lineHeight: 1.1, fontWeight: 700 }}>
            Agentforce Revenue Management Consultant
          </div>
          <div style={{ fontSize: 30, color: "#c9d4dc" }}>
            Study guide and four original 60-question mock exams
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#9fb0bb" }}>
          Not affiliated with Salesforce · Original questions only
        </div>
      </div>
    ),
    size,
  );
}
