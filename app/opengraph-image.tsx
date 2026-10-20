import { ImageResponse } from "next/og";

export const alt = "bremsstrahlung: AI, systems and web projects";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          background: "#f9f5d7",
          color: "#282828",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "6px dashed #282828",
            padding: 56,
          }}
        >
          <div style={{ fontSize: 28, color: "#665c54" }}>third year, engineering</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 104,
                fontWeight: 800,
                letterSpacing: -3,
                borderBottom: "8px dashed #3a7280",
                alignSelf: "flex-start",
              }}
            >
              bremsstrahlung
            </div>
            <div style={{ fontSize: 34, color: "#665c54", marginTop: 32 }}>
              ai · systems · web — python · c++ · c · rust
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
