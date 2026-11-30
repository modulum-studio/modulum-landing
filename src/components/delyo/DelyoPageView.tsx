import DelyoContent from "./DelyoContent";
import { delyoIcon, delyoShots } from "@/assets/delyo";
import type { Lang } from "@/i18n/dictionary";
import { delyoJsonLd } from "@/lib/delyo-seo";

export default function DelyoPageView({ lang }: { lang: Lang }) {
  const jsonLd = delyoJsonLd(lang, { icon: delyoIcon.src, screenshots: delyoShots[lang].map((s) => s.src) });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DelyoContent />
    </>
  );
}
