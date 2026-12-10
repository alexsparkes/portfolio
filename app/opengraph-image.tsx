import { ImageResponse } from "next/og";
import { LOGO_PATHS, LOGO_VIEWBOX } from "@/components/icons/logo";

export const dynamic = "force-static";
export const alt = "Alex Sparkes, developer and co-founder of Heuro Studios";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Loads one Google font subset as TTF for the share image. Returns null on any
 * failure so the image still renders (in the default face) instead of breaking
 * the build.
 */
async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

const NAME = "ALEX SPARKES";
const LINE = "Developer, Co-Founder of Heuro Studios · Hull, UK";

export default async function OpengraphImage() {
  const [display, lexend] = await Promise.all([
    // Satori renders static fonts only, so the condensed look comes from Archivo Narrow.
    loadGoogleFont("Archivo+Narrow:wght@700", NAME),
    loadGoogleFont("Lexend+Deca", LINE),
  ]);

  const fonts = [
    ...(display ? [{ name: "Display", data: display, style: "normal" as const, weight: 700 as const }] : []),
    ...(lexend ? [{ name: "Lexend", data: lexend, style: "normal" as const, weight: 400 as const }] : []),
  ];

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
          background: "#000000",
          backgroundImage:
            "radial-gradient(70% 90% at 30% 110%, rgba(250,250,250,0.20), rgba(250,250,250,0.05) 50%, transparent 80%)",
          color: "#FAFAFA",
        }}
      >
        <svg width="42" height="64" viewBox={LOGO_VIEWBOX} fill="#FAFAFA">
          {LOGO_PATHS.map((d) => (
            <path key={d.slice(0, 12)} d={d} />
          ))}
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: display ? "Display" : "sans-serif",
              fontSize: 168,
              lineHeight: 0.9,
              letterSpacing: "-0.005em",
            }}
          >
            {NAME}
          </div>
          <div
            style={{
              marginTop: 28,
              paddingTop: 24,
              borderTop: "1px solid rgba(250,250,250,0.18)",
              fontFamily: lexend ? "Lexend" : "sans-serif",
              fontSize: 30,
              color: "rgba(250,250,250,0.72)",
            }}
          >
            {LINE}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
