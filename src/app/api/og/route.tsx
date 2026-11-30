import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1A3A2A 0%, #2A7C6F 50%, #1A3A2A 100%)",
          fontFamily: "serif",
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 16,
            background: "rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 48, color: "#F7F3ED", fontWeight: 700 }}>
            K
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#F7F3ED",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          Karnali View Lodge
        </div>

        {/* Divider */}
        <div
          style={{
            width: 100,
            height: 2,
            background: "#E8DCC8",
            margin: "20px 0",
            opacity: 0.6,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            fontSize: 24,
            color: "#E8DCC8",
            textAlign: "center",
            opacity: 0.9,
          }}
        >
          Chisapani, Kailali · River View Rooms · Near Bardiya
        </div>

        {/* Rating */}
        <div
          style={{
            marginTop: 20,
            fontSize: 18,
            color: "#E8DCC8",
            display: "flex",
            alignItems: "center",
            gap: 8,
            opacity: 0.8,
          }}
        >
          <span>★★★★☆</span>
          <span>4.3/5 · 111 Google Reviews</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
