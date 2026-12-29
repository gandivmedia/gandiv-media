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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080D20",
          border: "2px solid #D4AF37",
          borderRadius: 6,
          color: "#F5DE9B",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        GM
      </div>
    ),
    {
      ...size,
    }
  );
}
