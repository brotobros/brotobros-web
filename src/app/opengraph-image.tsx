import { ImageResponse } from "next/og";
import { TAGLINE_PATH, WORDMARK_PATH } from "@/components/ui/logo-paths";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.5 1.3 253 65.8"><path fill="#fff" fill-rule="evenodd" d="${WORDMARK_PATH}${TAGLINE_PATH}"/></svg>`,
).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 80% 28%, rgba(242,56,156,0.5), transparent 36%), radial-gradient(circle at 62% 58%, rgba(123,47,247,0.55), transparent 50%), #050308",
          color: "#f5f3fa",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logo} width={330} height={85} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 300, letterSpacing: -5, lineHeight: 0.95 }}>Websites, apps</div>
          <div style={{ fontSize: 112, fontWeight: 300, letterSpacing: -5, lineHeight: 0.95 }}>and AI that grow</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#b9b3c9" }}>
            Built by a remote-first team of developer friends.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
