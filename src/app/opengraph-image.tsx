import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { profile } from "@/content/content";
import { siteName } from "@/lib/site";

// Link-preview image (Open Graph + Twitter): the AymanOS desktop with the Welcome window.
// Generated at build time. Colours are the design tokens from globals.css.

export const alt = `${profile.fullName}, ${profile.role}, shown as a window on the AymanOS desktop`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = {
  desk: "#1f5e52",
  glow: "#2b7a6a",
  chrome: "#c6c6c6",
  hi: "#ffffff",
  hiSoft: "#e8e8e8",
  lo: "#7b7b7b",
  dk: "#1b1b1b",
  title1: "#0d4a3d",
  title2: "#248068",
  accent: "#ff6b4a",
  ink: "#111111",
  ink2: "#333333",
};

const firstName = profile.name.split(" ")[0];
const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");
const pixelText = `${initials}${firstName}OS`;

/**
 * A Google font as TTF for the image renderer (it can't read woff2), subset to `text`.
 * Cached for good, so it is fetched once per build. Null if the fetch fails; the image still renders.
 */
async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("max");
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

const raised = {
  background: C.chrome,
  borderStyle: "solid" as const,
  borderWidth: 3,
  borderColor: `${C.hi} ${C.dk} ${C.dk} ${C.hi}`,
  boxShadow: `inset -2px -2px 0 ${C.lo}, inset 2px 2px 0 ${C.hiSoft}`,
};

const sunken = {
  borderStyle: "solid" as const,
  borderWidth: 3,
  borderColor: `${C.lo} ${C.hi} ${C.hi} ${C.lo}`,
};

/** Window control button. An empty label draws the maximize box. */
function TitleButton({ label }: { label: string }) {
  return (
    <div
      style={{
        ...raised,
        width: 34,
        height: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        fontWeight: 700,
        color: C.ink,
      }}
    >
      {label || <div style={{ width: 14, height: 12, border: `2px solid ${C.ink}`, borderTopWidth: 4 }} />}
    </div>
  );
}

// Every string drawn in the text font, so the font subset covers it.
const sansText = [
  `Welcome — ${profile.name}`,
  `Hi, I'm ${firstName}.`,
  profile.tagline,
  profile.role,
  `${profile.status} · ${profile.location}`,
  "Start",
  siteName,
  "_×",
].join("");

export default async function Image() {
  const [pixelFont, sansRegular, sansBold] = await Promise.all([
    loadGoogleFont("Silkscreen", 700, pixelText),
    loadGoogleFont("Noto Sans", 400, sansText),
    loadGoogleFont("Noto Sans", 700, sansText),
  ]);
  const fonts = [
    pixelFont && { name: "Silkscreen", data: pixelFont, weight: 700 as const, style: "normal" as const },
    sansRegular && { name: "Noto Sans", data: sansRegular, weight: 400 as const, style: "normal" as const },
    sansBold && { name: "Noto Sans", data: sansBold, weight: 700 as const, style: "normal" as const },
  ].filter((f) => f !== null);
  const pixel = pixelFont ? "Silkscreen" : "Noto Sans";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `radial-gradient(900px 520px at 70% 30%, ${C.glow} 0%, ${C.desk} 70%)`,
          fontFamily: "Noto Sans",
        }}
      >
        {/* Desktop */}
        <div
          style={{ flex: 1, display: "flex", alignItems: "flex-start", position: "relative", padding: "56px 0 0 72px" }}
        >
          {/* Wordmark */}
          <div
            style={{
              position: "absolute",
              right: 56,
              bottom: 40,
              display: "flex",
              fontFamily: pixel,
              fontSize: 64,
              color: "rgba(255,255,255,0.16)",
            }}
          >
            {firstName}
            <span style={{ color: "rgba(255,107,74,0.45)" }}>OS</span>
          </div>

          {/* Welcome window */}
          <div style={{ ...raised, width: 860, display: "flex", flexDirection: "column", padding: 5 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 46,
                padding: "0 6px 0 14px",
                background: `linear-gradient(90deg, ${C.title1}, ${C.title2})`,
                color: "#fff",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              <div style={{ flex: 1, display: "flex" }}>Welcome — {profile.name}</div>
              <div style={{ display: "flex", gap: 4 }}>
                <TitleButton label="_" />
                <TitleButton label="" />
                <TitleButton label="×" />
              </div>
            </div>

            <div style={{ display: "flex", gap: 32, padding: 32 }}>
              <div
                style={{
                  ...sunken,
                  width: 200,
                  height: 250,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `linear-gradient(160deg, #2a9479, ${C.title1})`,
                  fontFamily: pixel,
                  fontSize: 72,
                  color: "#fff",
                  textShadow: `5px 5px 0 ${C.accent}`,
                }}
              >
                {initials}
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 48, fontWeight: 700, color: C.ink, lineHeight: 1.1 }}>
                  {`Hi, I'm ${firstName}.`}
                </div>
                <div style={{ fontSize: 34, fontWeight: 700, color: C.ink, lineHeight: 1.2, marginTop: 8 }}>
                  {profile.tagline}
                </div>
                <div style={{ display: "flex", alignItems: "center", marginTop: 26, fontSize: 24, color: C.ink2 }}>
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: 8,
                      background: "#2ecc71",
                      border: "3px solid #fff",
                      marginRight: 12,
                    }}
                  />
                  {profile.role}
                </div>
                <div style={{ display: "flex", fontSize: 24, color: C.ink2, marginTop: 8, marginLeft: 28 }}>
                  {profile.status} · {profile.location}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Taskbar */}
        <div
          style={{
            ...raised,
            borderWidth: "3px 0 0 0",
            height: 64,
            display: "flex",
            alignItems: "center",
            padding: "0 10px",
            gap: 10,
          }}
        >
          <div style={{ ...raised, height: 46, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", fontSize: 24, fontWeight: 700 }}>
            <div style={{ display: "flex", flexWrap: "wrap", width: 26, height: 26, gap: 2 }}>
              <div style={{ width: 12, height: 12, background: "#ff6b4a" }} />
              <div style={{ width: 12, height: 12, background: "#2a9479" }} />
              <div style={{ width: 12, height: 12, background: "#f2c94c" }} />
              <div style={{ width: 12, height: 12, background: "#3b82c4" }} />
            </div>
            Start
          </div>
          <div style={{ flex: 1, display: "flex" }} />
          <div style={{ display: "flex", fontSize: 24, color: C.ink2, paddingRight: 12 }}>{siteName}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    },
  );
}
