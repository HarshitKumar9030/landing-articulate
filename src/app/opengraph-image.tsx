import { ImageResponse } from "next/og";

export const alt = "ArticulateX: From Um to Unmissible.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ alignItems: "stretch", background: "#111525", color: "#f7f8fc", display: "flex", height: "100%", overflow: "hidden", padding: "72px", position: "relative", width: "100%" }}>
        <div style={{ background: "#3159df", borderRadius: "999px", display: "flex", height: "620px", opacity: 0.72, position: "absolute", right: "-160px", top: "-230px", width: "620px" }} />
        <div style={{ background: "#875ee9", borderRadius: "999px", bottom: "-280px", display: "flex", height: "610px", opacity: 0.7, position: "absolute", right: "170px", width: "610px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", width: "100%" }}>
          <div style={{ alignItems: "center", display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: "-1px" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="14 14 128 128" style={{ marginRight: 16 }}>
              <path d="M26.2 26L26.2 94L95.5 60Z" fill="#f6f7fa" stroke="#f6f7fa" strokeWidth="20" strokeLinejoin="round" />
              <path d="M129.2 63L129.2 129.5L74 98.5Z" fill="#cdcfdf" stroke="#cdcfdf" strokeWidth="20" strokeLinejoin="round" />
            </svg>
            <span>Articulate</span><span style={{ color: "#a39f94", marginLeft: -2 }}>X</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "870px" }}>
            <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: "-6px", lineHeight: 0.94 }}>From Um to</div>
            <div style={{ color: "#aeb8d1", fontSize: 92, fontWeight: 700, letterSpacing: "-6px", lineHeight: 0.94 }}>Unmissible.</div>
          </div>
          <div style={{ color: "#c5ccdd", display: "flex", fontSize: 24 }}>Communication coaching, led by practitioners.</div>
        </div>
      </div>
    ),
    size,
  );
}
