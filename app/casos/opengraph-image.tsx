import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Mi portafolio se puede tocar, con Opportunity Graph como proyecto destacado";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0d1b2b",
          color: "#f5f8fa",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#2dd4bf",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          <span>PORTAFOLIO INTERACTIVO</span>
          <span>DANIEL COY</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: -3,
              maxWidth: 900,
            }}
          >
            Mi portafolio se puede tocar
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.25,
              color: "#c7d5e2",
              maxWidth: 920,
            }}
          >
            Opportunity Graph como proyecto destacado y tres casos más en pestañas.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            "Opportunity Graph",
            "Dental Marketing AI",
            "Auditor Inteligente",
            "OpsLeak",
          ].map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                border: "2px solid #31516e",
                borderRadius: 999,
                padding: "12px 22px",
                fontSize: 25,
                color: name === "Opportunity Graph" ? "#06231f" : "#f5f8fa",
                background: name === "Opportunity Graph" ? "#2dd4bf" : "#12283d",
                fontWeight: name === "Opportunity Graph" ? 700 : 400,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
