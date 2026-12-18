import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#8FAE93",
          color: "#2F3A33",
          display: "flex",
          fontFamily: "Arial, sans-serif",
          fontSize: 14,
          fontWeight: 700,
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        MP
      </div>
    ),
    size,
  );
}
