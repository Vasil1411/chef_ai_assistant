import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FCEADB",
          borderRadius: "110px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "16px solid #E85D04",
        }}
      >
        <div
          style={{
            fontSize: 128,
            fontWeight: 900,
            color: "#9B370D",
            letterSpacing: "-4px",
          }}
        >
          CHEF
        </div>
      </div>
    ),
    { ...size }
  );
}