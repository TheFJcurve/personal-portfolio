import { ImageResponse } from "next/og";
import { content } from "@/content";

const { profile, education, site } = content;

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#121212",
          color: "#ededed",
          borderLeft: "24px solid #c53030",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#fc8181" }}>{profile.role}</div>
        <div style={{ fontSize: 32, marginTop: 12, color: "#a0a0a0" }}>{education.institution}</div>
        <div style={{ fontSize: 28, marginTop: 48, color: "#898989" }}>{site.domain}</div>
      </div>
    ),
    size,
  );
}
