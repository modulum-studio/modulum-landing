import type { MetadataRoute } from "next";
import { delyoAlternates } from "@/lib/delyo-seo";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const delyo = { lastModified, alternates: { languages: delyoAlternates } };
  return [
    { url: SITE_URL, lastModified },
    { url: delyoAlternates.en, ...delyo },
    { url: delyoAlternates.es, ...delyo },
    { url: `${SITE_URL}/worklog`, lastModified },
    { url: `${SITE_URL}/kompkit`, lastModified },
    { url: `${SITE_URL}/privacy`, lastModified },
  ];
}
