import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { ABOUT_IMAGE, HERO_IMAGE, projectsData } from "@/data/projects";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date("2026-12-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const imgUrl = (filename: string) =>
    `${baseUrl}/images/projects/${filename}`;

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [imgUrl(HERO_IMAGE.filename)],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
      images: projectsData.map((p) => imgUrl(p.imageFilename)),
    },
    {
      url: `${baseUrl}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.75,
      images: [imgUrl(ABOUT_IMAGE.filename)],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = siteConfig.services.map(
    (service) => ({
      url: `${baseUrl}${service.href}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [imgUrl(service.imageFilename)],
    })
  );

  return [...coreRoutes, ...serviceRoutes];
}
