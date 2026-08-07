import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          pl: `${SITE_URL}/pl`,
          "x-default": `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/pl`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          pl: `${SITE_URL}/pl`,
          "x-default": `${SITE_URL}/en`,
        },
      },
    },
  ];
}
