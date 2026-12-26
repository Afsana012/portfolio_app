import { ImageResponse } from "next/og"

import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"

export const alt = `${PORTFOLIO_PROFILE.name}, ${PORTFOLIO_PROFILE.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#080f17",
        color: "#f1f5f9",
      }}
    >
      <div style={{ display: "flex", fontSize: 76 }}>
        {PORTFOLIO_PROFILE.name}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 40,
          color: "#38bdf8",
          marginTop: 24,
        }}
      >
        {`${PORTFOLIO_PROFILE.role} at ${PORTFOLIO_PROFILE.company}`}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 30,
          color: "#94a3b8",
          marginTop: 24,
        }}
      >
        {PORTFOLIO_PROFILE.tagline}
      </div>
    </div>,
    size
  )
}
