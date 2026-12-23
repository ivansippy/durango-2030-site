import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Durango 2030, UCI Mountain Bike World Championships at Purgatory Resort, Colorado";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STRIPES = ["#3d8fdc", "#e8361f", "#000000", "#f6e313", "#36a33a"];
const dir = join(process.cwd(), "src/app/_og");

export default async function Image() {
  const [photo, black, semibold] = await Promise.all([
    readFile(join(dir, "background.jpg")),
    readFile(join(dir, "archivo-expanded-black.ttf")),
    readFile(join(dir, "archivo-semibold.ttf")),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Archivo" }}>
        <img
          src={src}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage:
              "linear-gradient(0deg, rgba(15,30,46,0.96) 0%, rgba(15,30,46,0.75) 40%, rgba(15,30,46,0.05) 85%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 64,
            bottom: 84,
            display: "flex",
            flexDirection: "column",
            color: "white",
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 600 }}>UCI Mountain Bike World Championships</div>
          <div style={{ fontSize: 98, fontWeight: 900, lineHeight: 1, marginTop: 8, letterSpacing: -2 }}>
            DURANGO 2030
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, opacity: 0.85, marginTop: 18 }}>
            Purgatory Resort, Colorado. Home of the first Worlds in 1990.
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", flexDirection: "column" }}>
          {STRIPES.map((c) => (
            <div key={c} style={{ height: 8, backgroundColor: c, display: "flex" }} />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: black, weight: 900, style: "normal" },
        { name: "Archivo", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
