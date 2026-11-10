import { MetadataRoute } from "next";
import { LANGUAGE_LANDINGS } from "@/lib/language-landings";
import { getBaseUrl } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date();

  const languageRoutes: MetadataRoute.Sitemap = LANGUAGE_LANDINGS.map((lang) => ({
    url: `${baseUrl}/languages/${lang.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/uscis-certified-translation`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/wes-academic-translation`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/immigration-law-firms`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    ...languageRoutes,
  ];
}
