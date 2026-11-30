import type { Metadata } from "next";
import type { Lang } from "@/i18n/dictionary";
import { DELYO_PLAY_URL, SITE_URL } from "./site";

const paths: Record<Lang, string> = { en: "/delyo", es: "/es/delyo" };

const copy: Record<Lang, { title: string; description: string; keywords: string[]; locale: string }> = {
  en: {
    title: "Delyo: padel match tracker for Android",
    description:
      "Log your padel matches, follow your form and see which partner you win with. No account, no ads, works offline. Free on Google Play.",
    keywords: ["Delyo", "padel match tracker", "padel app", "padel stats", "padel score", "Android"],
    locale: "en_US",
  },
  es: {
    title: "Delyo: app para apuntar tus partidos de pádel",
    description:
      "Apunta tus partidos de pádel, sigue tu forma y descubre con qué compañero ganas. Sin cuenta, sin anuncios y sin conexión. Gratis en Google Play.",
    keywords: ["Delyo", "app de pádel", "apuntar partidos de pádel", "estadísticas de pádel", "marcador de pádel", "Android"],
    locale: "es_ES",
  },
};

export const delyoAlternates = {
  en: `${SITE_URL}${paths.en}`,
  es: `${SITE_URL}${paths.es}`,
};

export function delyoMetadata(lang: Lang): Metadata {
  const { title, description, keywords, locale } = copy[lang];
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: paths[lang], languages: { ...paths, "x-default": paths.en } },
    openGraph: {
      title,
      description,
      url: paths[lang],
      type: "website",
      siteName: "Modulum Studio",
      locale,
      alternateLocale: [copy[lang === "en" ? "es" : "en"].locale],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function delyoJsonLd(lang: Lang, images: { icon: string; screenshots: string[] }) {
  const url = delyoAlternates[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        name: "Delyo",
        description: copy[lang].description,
        operatingSystem: "Android",
        applicationCategory: "SportsApplication",
        url,
        installUrl: DELYO_PLAY_URL,
        sameAs: [DELYO_PLAY_URL],
        inLanguage: lang,
        image: `${SITE_URL}${images.icon}`,
        screenshot: images.screenshots.map((src) => `${SITE_URL}${src}`),
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        author: { "@type": "Organization", name: "Modulum Studio", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Modulum Studio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Delyo", item: url },
        ],
      },
    ],
  };
}
