import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Pawlo: the household sticker chart for pet care. Every task gets a sticker in the color of whoever did it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#12141B";
const SHEET = "#EDF1F6";

function Sticker({ who, time, color, tilt }: { who: string; time: string; color: string; tilt: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 22px",
        borderRadius: "999px",
        background: color,
        border: "5px solid #fff",
        color: "#fff",
        fontSize: "30px",
        transform: `rotate(${tilt}deg)`,
        boxShadow: "0 3px 3px rgba(16,20,40,.14), 0 10px 22px -4px rgba(16,20,40,.26)",
      }}
    >
      {who} · {time}
    </div>
  );
}

function Row({ task, children, last }: { task: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "104px",
        padding: "0 30px",
        borderBottom: last ? "none" : "2px solid rgba(18,20,27,.08)",
      }}
    >
      <div style={{ fontSize: "34px", color: INK }}>{task}</div>
      {children}
    </div>
  );
}

export default async function Image() {
  const rounded = await readFile(join(process.cwd(), "src/app/fonts/Nunito-ExtraBold.ttf"));
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 72px",
          background: SHEET,
          fontFamily: "Nunito",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: "520px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <img src={logoSrc} alt="" width={68} height={68} style={{ borderRadius: "16px" }} />
            <div style={{ fontSize: "40px", color: INK }}>Pawlo</div>
          </div>
          <div style={{ marginTop: "40px", fontSize: "68px", lineHeight: 1.02, color: INK, letterSpacing: "-2px" }}>
            Did anyone feed the dog?
          </div>
          <div style={{ marginTop: "24px", fontSize: "30px", lineHeight: 1.3, color: "#5C5F68" }}>
            One chart for the whole household. Every task gets a sticker in the color of whoever did it.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "520px",
            background: "#fff",
            borderRadius: "36px",
          }}
        >
          <Row task="Breakfast">
            <Sticker who="Sam" time="7:42" color="#D93A22" tilt={-4} />
          </Row>
          <Row task="Morning walk">
            <Sticker who="Alex" time="8:15" color="#2A4FF0" tilt={3} />
          </Row>
          <Row task="Allergy pill">
            <div
              style={{
                display: "flex",
                padding: "12px 34px",
                borderRadius: "999px",
                border: "4px dashed #6E3BFF",
                background: "rgba(110,59,255,.09)",
                color: "#6E3BFF",
                fontSize: "28px",
              }}
            >
              Due now
            </div>
          </Row>
          <Row task="Dinner" last>
            <div
              style={{
                display: "flex",
                width: "170px",
                height: "62px",
                borderRadius: "999px",
                border: "4px dashed rgba(18,20,27,.4)",
              }}
            />
          </Row>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Nunito", data: rounded, style: "normal", weight: 800 }] },
  );
}
