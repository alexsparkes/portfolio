import { ImageResponse } from "next/og";
import { LOGO_PATHS, LOGO_VIEWBOX } from "@/components/icons/logo";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon. iOS rounds the corners itself, so this is a full square. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
        }}
      >
        <svg width="78" height="120" viewBox={LOGO_VIEWBOX} fill="#FAFAFA">
          {LOGO_PATHS.map((d) => (
            <path key={d.slice(0, 12)} d={d} />
          ))}
        </svg>
      </div>
    ),
    size
  );
}
