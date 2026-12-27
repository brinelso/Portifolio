import { ImageResponse } from "next/og";
import { profile } from "../data/profile";

export const dynamic = "force-static";

export function GET() {
  const red = "#ff4537";
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#0b0b0a",
        color: "#f2efe9",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 30, letterSpacing: 4 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ height: 38, width: 10, marginRight: 6, transform: "skewX(-20deg)", background: red }}
          />
        ))}
        <span style={{ marginLeft: 22 }}>BUILD LOG</span>
      </div>
      <div style={{ display: "flex", fontSize: 130, letterSpacing: -7, marginTop: 64, fontWeight: 700 }}>
        {profile.name}
        <span style={{ color: red }}>.</span>
      </div>
      <div style={{ fontSize: 42, color: "#ccc9c3" }}>Engenharia de software e IA aplicada</div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginTop: "auto",
          paddingTop: 34,
          borderTop: "2px solid #343431",
          fontSize: 36,
        }}
      >
        <span style={{ color: red }}>01</span>
        <div style={{ width: 76, height: 3, margin: "0 24px", background: red }} />
        SciTec OS
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
