/**
 * Minimal client-safe subset of business contact & nav data.
 * Keeping Client Components imported from here prevents shipping server-only
 * SEO data (FAQs, neighborhoods, materials, reviews) in the browser JS bundle.
 */
export const contactConfig = {
  businessName: "Seattle Premium Decks",
  ownerName: "Konstantin",
  phoneDisplay: "(206) 350-2525",
  phoneHref: "tel:+12063502525",
  smsHref:
    "sms:+12063502525?&body=Hi%20Konstantin%2C%20I%27d%20like%20a%20deck%20estimate%20in%20Seattle.",
  email: "seattlepremiumdecks@gmail.com",
  formConfig: {
    provider: "web3forms" as "formspree" | "web3forms",
    endpoint:
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      "https://api.web3forms.com/submit",
    web3formsAccessKey:
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
      "bf9f6f08-7583-4348-86b9-b6cbdc3d8f7e",
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-MH5DZVVH",
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18310115393",
    googleAdsLeadLabel:
      process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "zw-bCNabwPkcEMHg-JpE",
  },
  navigation: [
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/about" },
  ],
  serviceLinks: [
    { slug: "custom-decks", href: "/services/custom-decks", title: "Custom Wood & Cedar Decks" },
    { slug: "composite-decking", href: "/services/composite-decking", title: "Composite & PVC Decking" },
    { slug: "deck-replacement", href: "/services/deck-replacement", title: "Deck Replacement & Resurfacing" },
    { slug: "deck-repair-railings", href: "/services/deck-repair-railings", title: "Deck Repairs, Stairs, Railings & Lighting" },
  ],
} as const;
