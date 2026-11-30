"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SubpageShell from "@/components/layout/SubpageShell";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import GradientCard from "@/components/ui/GradientCard";
import IconBadge from "@/components/ui/IconBadge";
import { GRADIENTS } from "@/lib/gradients";
import { useLang } from "@/i18n/LanguageProvider";
import icon from "@/assets/worklog/icon.png";
import draftShot from "@/assets/worklog/borrador.png";
import menuShot from "@/assets/worklog/menu.png";
import reportShot from "@/assets/worklog/informe.png";

const section = "relative border-t border-neutral-200/70 py-20 md:py-28 px-6 md:px-12";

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
  <Svg key="draft"><circle cx="6" cy="5" r="2.5" /><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="7" r="2.5" /><path d="M6 7.5v9M18 9.5c0 5-6 4-11 7" /></Svg>,
  <Svg key="review"><path d="M3 6h9M17 6h4M3 12h3M11 12h10M3 18h11M19 18h2" /><circle cx="14.5" cy="6" r="2.5" /><circle cx="8.5" cy="12" r="2.5" /><circle cx="16.5" cy="18" r="2.5" /></Svg>,
  <Svg key="timer"><circle cx="12" cy="13.5" r="8" /><path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5v3" /></Svg>,
  <Svg key="menu"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 16.5V14M12 16.5V12M16 16.5V13" /></Svg>,
  <Svg key="projects"><path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></Svg>,
  <Svg key="reports"><path d="M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM14 3v5h5M8.5 13h7M8.5 16.5h7" /></Svg>,
];

export default function WorklogContent() {
  const { t } = useLang();
  const d = t.worklog;

  return (
    <SubpageShell
      footer={
        <>
          <p className="text-center md:text-left">
            <strong className="text-neutral-700">{d.footer.notice}</strong> {d.footer.noticeText}
          </p>
          <p>© {new Date().getFullYear()} Modulum Studio</p>
        </>
      }
    >
      <section className="px-6 md:px-12 pt-20 pb-20 md:pt-28 md:pb-28 text-center">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-medium rounded-full bg-white border border-neutral-200 text-neutral-600">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {d.status} · macOS
            </span>
            <Image src={icon} alt="" width={96} height={96} loading="eager" className="mx-auto mb-6" />
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-neutral-900 mb-6">Worklog</h1>
            <div className="w-16 h-1 rounded-full mx-auto mb-8" style={{ background: GRADIENTS.brand }} />
            <p className="text-2xl md:text-3xl text-neutral-700 font-light max-w-3xl mx-auto mb-4">{d.tagline}</p>
            <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed">{d.sub}</p>
          </Reveal>
          <Reveal delay={150}>
            <figure className="mt-14">
              <Image
                src={draftShot}
                alt={d.alt.draft}
                sizes="(min-width: 1100px) 1024px, 100vw"
                fetchPriority="high"
                loading="eager"
                className="w-full h-auto drop-shadow-2xl"
              />
              <figcaption className="mt-5 text-sm text-neutral-500">{d.screenshotNote}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className={`${section} bg-white/60`}>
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

      <section className={section}>
        <div className="max-w-5xl mx-auto">
          <SectionHeader title={d.flow.title} subtitle={d.flow.subtitle} />
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2.55fr] gap-10 md:gap-6 items-start">
            <Reveal>
              <figure>
                <Image
                  src={menuShot}
                  alt={d.alt.menu}
                  sizes="(min-width: 768px) 280px, 280px"
                  className="w-full max-w-[17.5rem] h-auto mx-auto drop-shadow-xl"
                />
                <figcaption className="mt-4 text-sm text-neutral-500 text-center">{d.flow.menuCaption}</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={120}>
              <figure>
                <Image
                  src={reportShot}
                  alt={d.alt.report}
                  sizes="(min-width: 1100px) 730px, 100vw"
                  className="w-full h-auto drop-shadow-xl"
                />
                <figcaption className="mt-4 text-sm text-neutral-500 text-center">{d.flow.reportCaption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white/60`}>
        <div className="max-w-4xl mx-auto [&>div]:mb-0">
          <SectionHeader title={d.privacy.title} subtitle={d.privacy.text} />
        </div>
      </section>

      <section className={section}>
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-5">{d.contact.title}</h2>
            <p className="text-lg md:text-xl text-neutral-500 leading-relaxed mb-10">{d.contact.text}</p>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-7 py-3 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-700 transition-colors"
            >
              {d.contact.button}
            </Link>
          </Reveal>
        </div>
      </section>
    </SubpageShell>
  );
}
