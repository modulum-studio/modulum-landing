import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import WorklogContent from "@/components/worklog/WorklogContent";

const title = "Worklog — Hours suggested from your Git commits";
const description =
  "A native macOS app that drafts your working hours from Git commits and calendar meetings, and creates reports and pro formas. In development.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["Worklog", "time tracking", "Git", "commits", "macOS", "pro forma", "freelance"],
  alternates: { canonical: "/worklog" },
  openGraph: { title, description, url: "/worklog", type: "website", siteName: "Modulum Studio" },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Worklog",
  description,
  operatingSystem: "macOS 14 or later",
  applicationCategory: "BusinessApplication",
  creativeWorkStatus: "In development",
  url: `${SITE_URL}/worklog`,
  author: { "@type": "Organization", name: "Modulum Studio", url: SITE_URL },
};

export default function WorklogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WorklogContent />
    </>
  );
}
