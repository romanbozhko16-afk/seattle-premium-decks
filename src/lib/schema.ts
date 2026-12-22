import { siteConfig, type FaqItem } from "@/data/siteConfig";
import type { ServicePageDetail } from "@/data/services";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
    telephone: "+1-206-350-2525",
    email: siteConfig.email,
    description:
      "Licensed, bonded, and insured Seattle deck builder specializing in custom Western Red Cedar decks, Trex and TimberTech composite decking, deck replacement, resurfacing, stairs, railings, and low-voltage lighting strictly in Seattle, WA.",
    priceRange: "$$-$$$",
    openingHours: siteConfig.hours.schemaOpeningHours,
    areaServed: [
      {
        "@type": "City",
        name: "Seattle",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Seattle",
          addressRegion: "WA",
          addressCountry: "US",
        },
      },
      ...siteConfig.neighborhoods.map((n) => ({
        "@type": "Place",
        name: `${n.name}, Seattle, WA`,
      })),
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Seattle",
      addressRegion: "WA",
      addressCountry: "US",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "Washington State Contractor License",
      value: siteConfig.license.number,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.ratings.google.score,
      reviewCount: siteConfig.ratings.google.count,
      bestRating: "5",
      worstRating: "1",
    },
    review: siteConfig.reviews.map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: r.author,
      },
      reviewBody: r.quote,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Seattle Deck Building Services",
      itemListElement: siteConfig.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: `${siteConfig.siteUrl}${service.href}`,
        },
      })),
    },
    sameAs: [
      siteConfig.socialLinks.google,
      siteConfig.socialLinks.thumbtack,
      siteConfig.socialLinks.yelp,
      siteConfig.socialLinks.houzz,
    ],
  };
}

export function buildFaqSchema(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(service: ServicePageDetail) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.schemaServiceType,
    description: service.metaDescription,
    url: `${siteConfig.siteUrl}${service.href}`,
    provider: {
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": `${siteConfig.siteUrl}/#business`,
      name: siteConfig.businessName,
      telephone: "+1-206-350-2525",
    },
    areaServed: {
      "@type": "City",
      name: "Seattle, WA",
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.href}`,
    })),
  };
}
