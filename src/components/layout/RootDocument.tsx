import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { LanguageProvider, type FixedLanguage } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/dictionary";
import { jsonLd } from "@/lib/root-metadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootDocument({ lang, fixed, children }: { lang: Lang; fixed?: FixedLanguage; children: ReactNode }) {
  return (
    <html lang={lang} className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider fixed={fixed}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
