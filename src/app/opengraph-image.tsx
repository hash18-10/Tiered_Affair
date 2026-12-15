import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "The Tiered Affair Christmas Dessert Collection";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "#12382b",
          color: "#f9f3e8",
          padding: 60,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#c4a46b" }}>
          {siteConfig.collectionName.toUpperCase()}
        </div>
        <div style={{ fontSize: 96, marginTop: 24, fontWeight: 700 }}>The Tiered Affair</div>
        <div style={{ fontSize: 30, marginTop: 24, opacity: 0.85 }}>
          Brownies, cupcakes, cheesecake boxes, biscuits and chocolates
        </div>
      </div>
    ),
    { ...size },
  );
}
