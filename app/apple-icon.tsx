import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FCEADB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "8px solid #E85D04",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: "#9B370D",
            letterSpacing: "-1.5px",
          }}
        >
          CHEF
        </div>
      </div>
    ),
    { ...size }
  );
}