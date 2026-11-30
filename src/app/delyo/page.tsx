import type { Metadata } from "next";
import DelyoContent from "@/components/delyo/DelyoContent";

const title = "Delyo — Padel match tracker";
const description =
  "Track your padel matches, see your form and find out who you win with. No account, no ads, works offline. Available on Google Play.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["Delyo", "padel", "pádel", "match tracker", "padel stats", "Android", "Flutter"],
  alternates: { canonical: "/delyo" },
  openGraph: { title, description, url: "/delyo", type: "website", siteName: "Modulum Studio" },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Delyo",
  description,
  operatingSystem: "Android",
  applicationCategory: "SportsApplication",
  url: "https://modulumstudio.com/delyo",
  installUrl: "https://play.google.com/store/apps/details?id=com.delyo.delyo",
  author: { "@type": "Organization", name: "Modulum Studio", url: "https://modulumstudio.com" },
};

export default function DelyoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DelyoContent />
    </>
  );
}
