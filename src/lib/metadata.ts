import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  imageFilename?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  imageFilename = "hero-seattle-deck.jpg",
  imageAlt = "Custom Seattle composite and cedar deck built by Seattle Premium Decks",
}: PageMetadataOptions): Metadata {
  const imagePath = `/images/projects/${imageFilename}`;
  const resolvedOgTitle = ogTitle || `${title} | ${siteConfig.businessName}`;
  const resolvedOgDescription = ogDescription || description;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: {
        "text/plain": `${siteConfig.siteUrl}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.businessName,
      url: path,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: imagePath,
          width: 1200,
          height: 900,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [imagePath],
    },
  };
}
