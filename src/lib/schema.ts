import { siteConfig, type FaqItem } from "@/data/siteConfig";
import type { ServicePageDetail } from "@/data/services";
import type { ProjectItem } from "@/data/projects";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/icon.svg`,
    image: `${siteConfig.siteUrl}/images/projects/hero-seattle-deck.jpg`,
    slogan: siteConfig.tagline,
    telephone: "+1-206-350-2525",
    email: siteConfig.email,
    currenciesAccepted: "USD",
    paymentAccepted: "Check, Bank Transfer, Credit Card",
    founder: {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/about#founder`,
      name: siteConfig.ownerName,
      jobTitle: "Owner & Lead Deck Builder",
      worksFor: {
        "@id": `${siteConfig.siteUrl}/#business`,
      },
    },
    description:
      "Licensed, bonded, and insured Seattle deck builder specializing in custom Western Red Cedar decks, Trex and TimberTech composite decking, deck replacement, resurfacing, stairs, railings, and low-voltage lighting strictly in Seattle, WA.",
    priceRange: "$$-$$$",
    openingHours: siteConfig.hours.schemaOpeningHours,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-206-350-2525",
        email: siteConfig.email,
        contactType: "sales",
        areaServed: "US-WA",
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Custom Wood Decks",
      "Western Red Cedar Decking",
      "Trex Composite Decking",
      "TimberTech AZEK PVC Decking",
      "Fiberon Composite Decking",
      "Deckorators Mineral Composite",
      "Deck Replacement and Resurfacing",
      "Aluminum and Stainless Cable Railings",
      "Low-Voltage Deck Lighting",
      "Seattle SDCI Deck Permits",
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Seattle",
        sameAs: "https://en.wikipedia.org/wiki/Seattle",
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
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.geo.latitude,
      longitude: siteConfig.address.geo.longitude,
    },
    hasMap: siteConfig.address.mapsUrl,
    identifier: {
      "@type": "PropertyValue",
      name: "Washington State Contractor License",
      value: siteConfig.license.number,
      url: siteConfig.license.verifyUrl,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "General Contractor Registration",
      name: `Washington State Contractor License #${siteConfig.license.number}`,
      url: siteConfig.license.verifyUrl,
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "Washington State Department of Labor & Industries",
        url: "https://lni.wa.gov",
      },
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
    ...(siteConfig.verifiedSameAs.length > 0
      ? { sameAs: [...siteConfig.verifiedSameAs] }
      : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    url: siteConfig.siteUrl,
    name: siteConfig.businessName,
    description: siteConfig.tagline,
    inLanguage: "en-US",
    publisher: {
      "@id": `${siteConfig.siteUrl}/#business`,
    },
  };
}

export function buildHomePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.siteUrl}/#webpage`,
    url: siteConfig.siteUrl,
    name: "Seattle Deck Builder | Custom Decks | Seattle Premium Decks",
    isPartOf: {
      "@id": `${siteConfig.siteUrl}/#website`,
    },
    about: {
      "@id": `${siteConfig.siteUrl}/#business`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.siteUrl}/images/projects/hero-seattle-deck.jpg`,
      width: 1344,
      height: 756,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#services", "#faq"],
    },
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
    "@id": `${siteConfig.siteUrl}${service.href}#service`,
    name: service.h1,
    serviceType: service.schemaServiceType,
    description: service.metaDescription,
    url: `${siteConfig.siteUrl}${service.href}`,
    image: `${siteConfig.siteUrl}/images/projects/${service.imageFilename}`,
    provider: {
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": `${siteConfig.siteUrl}/#business`,
      name: siteConfig.businessName,
      telephone: "+1-206-350-2525",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Seattle, WA",
      },
      ...siteConfig.neighborhoods.map((n) => ({
        "@type": "Place",
        name: `${n.name}, Seattle, WA`,
      })),
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description:
        "Free on-site estimate with written, itemized scope in Seattle, WA.",
      url: `${siteConfig.siteUrl}/contact`,
    },
  };
}

export function buildProjectsCollectionSchema(projects: readonly ProjectItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.siteUrl}/projects#collection`,
    url: `${siteConfig.siteUrl}/projects`,
    name: "Seattle Deck Projects Gallery",
    description:
      "Completed custom Western Red Cedar decks, Trex and TimberTech composite decks, resurfacing, stairs, and railing projects built in Seattle, WA.",
    isPartOf: {
      "@id": `${siteConfig.siteUrl}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.scope,
          image: `${siteConfig.siteUrl}/images/projects/${project.imageFilename}`,
          locationCreated: {
            "@type": "Place",
            name: project.neighborhood.includes("Seattle")
              ? project.neighborhood
              : `${project.neighborhood}, Seattle, WA`,
          },
          creator: {
            "@id": `${siteConfig.siteUrl}/#business`,
          },
        },
      })),
    },
  };
}

export function buildAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.siteUrl}/about#page`,
    url: `${siteConfig.siteUrl}/about`,
    name: `About ${siteConfig.ownerName} & ${siteConfig.businessName}`,
    isPartOf: {
      "@id": `${siteConfig.siteUrl}/#website`,
    },
    mainEntity: {
      "@id": `${siteConfig.siteUrl}/#business`,
    },
  };
}

export function buildContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.siteUrl}/contact#page`,
    url: `${siteConfig.siteUrl}/contact`,
    name: "Free Deck Estimate in Seattle, WA",
    isPartOf: {
      "@id": `${siteConfig.siteUrl}/#website`,
    },
    mainEntity: {
      "@id": `${siteConfig.siteUrl}/#business`,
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
