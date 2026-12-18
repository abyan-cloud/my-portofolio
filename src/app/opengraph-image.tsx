import { ImageResponse } from "next/og";

export const alt =
  "Pratinjau MY-PORTFOLIO dengan identitas editorial sage dan portfolio developer interaktif";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          padding: 68,
          background: "#F7F3EC",
          color: "#2F3A33",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 100,
            right: 40,
            width: 300,
            height: 300,
            border: "1px solid #8FAE93",
            borderRadius: "48% 52% 56% 44%",
            transform: "rotate(-18deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 155,
            right: 115,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "#DCE7D9",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          <span>MY—PORTFOLIO</span>
          <span>INTERACTIVE / DIGITAL / PERSONAL</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Georgia, serif",
            fontSize: 90,
            letterSpacing: -6,
            lineHeight: 0.98,
          }}
        >
          <span>A little more</span>
          <span style={{ color: "#526653", fontStyle: "italic" }}>feeling in the web.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            letterSpacing: 3,
          }}
        >
          <span>PORTFOLIO DEVELOPER INTERAKTIF</span>
          <span>01 — 07</span>
        </div>
      </div>
    ),
    size,
  );
}
