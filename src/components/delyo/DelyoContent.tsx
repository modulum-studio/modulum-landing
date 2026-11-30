"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import SubpageShell from "@/components/layout/SubpageShell";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import GradientCard from "@/components/ui/GradientCard";
import IconBadge from "@/components/ui/IconBadge";
import { GRADIENTS } from "@/lib/gradients";
import { useLang } from "@/i18n/LanguageProvider";
import icon from "@/assets/delyo/icon.png";
import es0 from "@/assets/delyo/es/01_home.png";
import es1 from "@/assets/delyo/es/02_matches.png";
import es2 from "@/assets/delyo/es/03_match_detail.png";
import es3 from "@/assets/delyo/es/04_players.png";
import es4 from "@/assets/delyo/es/05_stats.png";
import es5 from "@/assets/delyo/es/06_add_match.png";
import en0 from "@/assets/delyo/en/01_home.png";
import en1 from "@/assets/delyo/en/02_matches.png";
import en2 from "@/assets/delyo/en/03_match_detail.png";
import en3 from "@/assets/delyo/en/04_players.png";
import en4 from "@/assets/delyo/en/05_stats.png";
import en5 from "@/assets/delyo/en/06_add_match.png";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.delyo.delyo";
const section = "relative border-t border-neutral-200/70 py-20 md:py-28 px-6 md:px-12";

const shots = {
  es: [es0, es1, es2, es3, es4, es5],
  en: [en0, en1, en2, en3, en4, en5],
};

const Svg = ({ children }: { children: ReactNode }) => (
  <svg
    className="w-6 h-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {children}
  </svg>
);

const featureIcons = [
  <Svg key="matches"><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M4 10h16M8 3v4M16 3v4" /></Svg>,
  <Svg key="stats"><path d="M5 20V11M12 20V4M19 20v-6" /></Svg>,
  <Svg key="players"><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.8a3.5 3.5 0 010 6.4M18 14.5c1.8.9 3 2.9 3 5.5" /></Svg>,
  <Svg key="share"><path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></Svg>,
  <Svg key="rules"><path d="M4 5.5A1.5 1.5 0 015.5 4H20v16H5.5A1.5 1.5 0 014 18.5zM4 18.5A1.5 1.5 0 015.5 17H20" /></Svg>,
  <Svg key="settings"><path d="M3 6h9M17 6h4M3 12h3M11 12h10M3 18h11M19 18h2" /><circle cx="14.5" cy="6" r="2.5" /><circle cx="8.5" cy="12" r="2.5" /><circle cx="16.5" cy="18" r="2.5" /></Svg>,
];

export default function DelyoContent() {
  const { t, lang } = useLang();
  const d = t.delyo;

  const playButton = (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center px-7 py-3 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-700 transition-colors"
    >
      {d.play}
    </a>
  );

  return (
    <SubpageShell
      footer={
        <>
          <p className="text-center md:text-left">
            <strong className="text-neutral-700">{d.footer.notice}</strong> {d.footer.noticeText}
          </p>
          <a href="/privacy" className="hover:text-neutral-900 transition-colors">{d.footer.privacy}</a>
        </>
      }
    >
      <section className="px-6 md:px-12 pt-20 pb-20 md:pt-28 md:pb-28 text-center">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-medium rounded-full bg-white border border-neutral-200 text-neutral-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {d.status}
            </span>
            <Image src={icon} alt="" width={96} height={96} loading="eager" className="mx-auto mb-6 rounded-[1.35rem] shadow-lg" />
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-neutral-900 mb-6">Delyo</h1>
            <div className="w-16 h-1 rounded-full mx-auto mb-8" style={{ background: GRADIENTS.brand }} />
            <p className="text-2xl md:text-3xl text-neutral-700 font-light max-w-3xl mx-auto mb-4">{d.tagline}</p>
            <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed mb-10">{d.sub}</p>
            {playButton}
          </Reveal>
        </div>
      </section>

      <section className={`${section} bg-white/60`}>
        <div className="max-w-4xl mx-auto">
          <SectionHeader title={d.screens.title} subtitle={d.screens.subtitle} />
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {shots[lang].map((shot, i) => (
              <li key={d.screens.items[i]}>
                <Reveal delay={(i % 3) * 100}>
                  <figure>
                    <Image
                      src={shot}
                      alt={d.screens.items[i]}
                      sizes="(min-width: 768px) 270px, 45vw"
                      className="w-full h-auto rounded-2xl border border-neutral-200 shadow-xl shadow-neutral-300/30"
                    />
                    <figcaption className="mt-3 text-sm text-neutral-500 text-center">{d.screens.items[i]}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-neutral-500 text-center">{d.screens.note}</p>
        </div>
      </section>

      <section className={section}>
        <div className="max-w-5xl mx-auto">
          <SectionHeader title={d.features.title} subtitle={d.features.subtitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.features.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 100}>
                <GradientCard gradient={GRADIENTS.brand} className="h-full" innerClassName="p-6">
                  <IconBadge className="w-12 h-12 mb-5">{featureIcons[i]}</IconBadge>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-[15px] text-neutral-500 leading-relaxed">{item.text}</p>
                </GradientCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-white/60`}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="[&>div]:mb-10">
            <SectionHeader title={d.privacy.title} subtitle={d.privacy.text} />
          </div>
          <Reveal>{playButton}</Reveal>
        </div>
      </section>
    </SubpageShell>
  );
}
