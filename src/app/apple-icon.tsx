import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-static";
export const revalidate = false;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3461D6 0%, #5B4BE0 50%, #8B5CF6 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          fontWeight: 900,
          position: "relative",
        }}
      >
        <span style={{ fontSize: 124, lineHeight: 1, letterSpacing: "-0.04em" }}>5</span>
        <span
          style={{
            position: "absolute",
            top: 38,
            right: 44,
            fontSize: 36,
            fontWeight: 500,
            lineHeight: 1,
          }}
        >
          th
        </span>
      </div>
    ),
    size
  );
}
