import { ImageResponse } from "next/og";
import type { Lang } from "@/i18n/dictionary";
import { loadOgFonts } from "./og-fonts";

export const delyoOgSize = { width: 1200, height: 630 };

const copy: Record<Lang, { subtitle: string; chips: string[] }> = {
  en: { subtitle: "Track your padel matches", chips: ["Android", "Offline", "No account"] },
  es: { subtitle: "Apunta tus partidos de pádel", chips: ["Android", "Sin conexión", "Sin cuenta"] },
};

export async function renderDelyoOgImage(lang: Lang) {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "linear-gradient(135deg, #ffffff 0%, #f3ecff 55%, #ffe9e0 100%)",
          color: "#171717",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: "#171717" }} />
          <div style={{ fontSize: 30, marginLeft: 16, color: "#525252", fontWeight: 600 }}>Modulum Studio</div>
        </div>
        <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>Delyo</div>
        <div style={{ fontSize: 40, color: "#737373", marginTop: 28 }}>{copy[lang].subtitle}</div>
        <div style={{ display: "flex", marginTop: 44 }}>
          {copy[lang].chips.map((l) => (
            <div
              key={l}
              style={{
                fontSize: 28,
                padding: "10px 26px",
                marginRight: 16,
                borderRadius: 999,
                background: "#ffffff",
                border: "2px solid #e5e5e5",
                color: "#404040",
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...delyoOgSize, fonts }
  );
}
