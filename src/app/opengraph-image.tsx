import { ImageResponse } from "next/og";
import { role, name } from "@/content";
export const alt = name + " — " + role;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#0a0a0a",
        color: "white",
        padding: 78,
        fontSize: 100,
        fontWeight: 700,
        lineHeight: 1.05,
        letterSpacing: -5,
      }}
    >
      <span style={{ fontSize: 42, marginBottom: 84, letterSpacing: -2 }}>
        LR.
      </span>
      <span>Likhith Reddy</span>
      <span>Chennareddy.</span>
      <span
        style={{
          fontSize: 42,
          marginTop: 36,
          letterSpacing: -1,
          fontWeight: 400,
        }}
      >
        {role}
      </span>
    </div>,
    size,
  );
}
