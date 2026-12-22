export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  platform: "Google" | "Thumbtack";
  rating: number;
  projectContext: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MaterialBrand {
  name: string;
  category: string;
  summary: string;
  bestFor: string;
}

export interface ServiceSummary {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  imageFilename: string;
  imageAlt: string;
}

export const siteConfig = {
  businessName: "Seattle Premium Decks",
  ownerName: "Konstantin",
  tagline: "Custom Wood & Composite Deck Builder in Seattle, WA",
  siteUrl: "https://seattlepremiumdecks.com",
  serviceAreaLabel: "Serving Seattle, WA",
  basedInLabel: "Based in Seattle, WA",
  city: "Seattle",
  state: "WA",
  country: "US",

  address: {
    street: "1420 5th Ave, Suite 2200",
    city: "Seattle",
    state: "WA",
    postalCode: "98101",
    country: "US",
    full: "1420 5th Ave, Suite 2200, Seattle, WA 98101",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Seattle+Premium+Decks+1420+5th+Ave+Suite+2200+Seattle+WA+98101",
    geo: {
      latitude: 47.6104,
      longitude: -122.3341,
    },
  },

  phoneDisplay: "(206) 350-2525",
  phoneHref: "tel:+12063502525",
  smsHref: "sms:+12063502525?&body=Hi%20Konstantin%2C%20I%27d%20like%20a%20deck%20estimate%20in%20Seattle.",
  email: "seattlepremiumdecks@gmail.com",
  emailHref: "mailto:seattlepremiumdecks@gmail.com",

  license: {
    number: "SEATTPD749L2",
    status: "Licensed, Bonded & Insured in WA",
    verifyUrl:
      "https://secure.lni.wa.gov/verify/Detail.aspx?UBI=&LIC=SEATTPD749L2",
  },

  hours: {
    display: "Mon - Sat: 7:00 AM - 6:00 PM",
    schemaOpeningHours: ["Mo-Sa 07:00-18:00"],
  },

  ratings: {
    google: {
      score: "5.0",
      count: 12,
      url: "https://www.google.com/maps/search/?api=1&query=Seattle+Premium+Decks+1420+5th+Ave+Suite+2200+Seattle+WA+98101",
    },
    thumbtack: {
      score: "5.0",
      count: 12,
      url: "https://www.thumbtack.com/wa/seattle/deck-builders/",
    },
  },

  /**
   * Connect your live form endpoint here (Formspree or Web3Forms).
   * Example Formspree: "https://formspree.io/f/YOUR_FORM_ID"
   * Example Web3Forms: "https://api.web3forms.com/submit" (also set web3formsAccessKey)
   */
  formConfig: {
    provider: "formspree" as "formspree" | "web3forms",
    endpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
    web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  },

  /**
   * Optional GA4 and Google Ads conversion IDs (set via env vars on Vercel/Cloudflare).
   * Zero client script overhead until configured.
   */
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "",
  },

  /**
   * Direct verified profile URLs emitted in Schema.org sameAs.
   * Only add direct business profile URLs here (never generic search result URLs):
   * e.g. Google Business Profile share URL, Thumbtack pro profile, Yelp biz page, Houzz pro page.
   */
  verifiedSameAs: [
    "https://secure.lni.wa.gov/verify/Detail.aspx?UBI=&LIC=SEATTPD749L2",
    "https://www.subser.com/pros/wa/seattle/seattle-premium-decks-seattle-seattpd749l2",
  ],

  /**
   * Outbound directory links for visitors (replace with direct profile URLs when available).
   */
  socialLinks: {
    google:
      "https://www.google.com/maps/search/?api=1&query=Seattle+Premium+Decks+Seattle+WA",
    thumbtack: "https://www.thumbtack.com/wa/seattle/deck-builders/",
    yelp: "https://www.yelp.com/search?find_desc=Seattle+Premium+Decks&find_loc=Seattle%2C+WA",
    houzz: "https://www.houzz.com/professionals/decks-patios-and-outdoor-enclosures/seattle-wa-us-probr0-bo~t_11819~r_5809844",
  },

  navigation: [
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/about" },
  ],

  neighborhoods: [
    {
      name: "Ballard",
      note: "Compact urban lots, elevated back decks, and low-maintenance composite upgrades.",
    },
    {
      name: "West Seattle",
      note: "View decks built for Puget Sound wind exposure, hillside footings, and cable railings.",
    },
    {
      name: "Queen Anne",
      note: "Sloped-lot structural framing, cedar stairs, and tight-access tear-outs.",
    },
    {
      name: "Capitol Hill",
      note: "Craftsman front porches, backyard cedar decks, and code-compliant guardrails.",
    },
    {
      name: "Fremont",
      note: "Multi-level decks and custom privacy screens for dense city parcels.",
    },
    {
      name: "Wallingford",
      note: "Classic Western Red Cedar builds and rotting deck replacements on older homes.",
    },
    {
      name: "Magnolia",
      note: "Elevated composite decks, aluminum railings, and stair lighting built for damp winters.",
    },
    {
      name: "Ravenna",
      note: "Shaded backyard decks engineered with airflow, joist tape, and drainage protection.",
    },
    {
      name: "Green Lake",
      note: "Resurfaced framing, new composite boards, and wider entry steps.",
    },
    {
      name: "Madison Park",
      note: "High-grade TimberTech and AZEK PVC decking with picture-frame borders.",
    },
    {
      name: "Beacon Hill",
      note: "Full structural rebuilds, ledger flashing corrections, and new concrete piers.",
    },
    {
      name: "Columbia City",
      note: "Backyard cedar and composite decks with clean railing lines and low-voltage lighting.",
    },
  ],

  services: [
    {
      slug: "custom-decks",
      href: "/services/custom-decks",
      title: "Custom Wood & Cedar Decks",
      shortTitle: "Custom Wood & Cedar",
      tagline: "Built with Western Red Cedar and moisture-protected structural framing.",
      description:
        "Ground-level and elevated custom decks framed with pressure-treated Douglas fir, butyl joist tape, stainless or structural-grade hardware, and clear or tight-knot Western Red Cedar boards.",
      highlights: [
        "Kiln-dried Western Red Cedar decking & fascia",
        "Proper Z-flashing and waterproofed ledger attachments",
        "Sized for Seattle lots, setbacks, and SDCI permit rules",
      ],
      imageFilename: "service-custom-cedar-deck.jpg",
      imageAlt: "Custom Western Red Cedar deck built in Seattle, WA",
    },
    {
      slug: "composite-decking",
      href: "/services/composite-decking",
      title: "Composite & PVC Decking",
      shortTitle: "Composite Decking",
      tagline: "Trex, TimberTech / AZEK, Fiberon, and Deckorators built for wet Seattle winters.",
      description:
        "Rot-resistant, low-maintenance composite and capped polymer decks installed with hidden fasteners, picture-frame borders, and proper ventilation so boards stay flat and moss-resistant year-round.",
      highlights: [
        "Trex, TimberTech / AZEK, Fiberon & Deckorators",
        "Hidden fastener systems and picture-frame perimeter trim",
        "Zero staining or splintering through Seattle rain",
      ],
      imageFilename: "service-composite-deck.jpg",
      imageAlt: "Composite deck installation with hidden fasteners in Seattle",
    },
    {
      slug: "deck-replacement",
      href: "/services/deck-replacement",
      title: "Deck Replacement & Resurfacing",
      shortTitle: "Replacement & Resurfacing",
      tagline: "Full tear-downs or smart board-and-railing upgrades over sound framing.",
      description:
        "We inspect your existing footings, beams, ledger board, and joists first. If the structure is solid and code-compliant, we can resurface it. If rot or outdated framing is present, we tear it out and rebuild properly.",
      highlights: [
        "Honest framing & ledger inspection before quoting",
        "Complete demolition, haul-away, and clean site prep",
        "Resurface with composite or cedar when framing passes inspection",
      ],
      imageFilename: "service-deck-replacement.jpg",
      imageAlt: "Replaced backyard deck and framing upgrade in Seattle",
    },
    {
      slug: "deck-repair-railings",
      href: "/services/deck-repair-railings",
      title: "Deck Repairs, Stairs, Railings & Lighting",
      shortTitle: "Repairs, Stairs & Railings",
      tagline: "Safe stairs, aluminum or cable railings, ledger fixes, and low-voltage lights.",
      description:
        "Targeted structural repairs, new stair stringers, and modern railing replacements including powder-coated aluminum, stainless cable, and cedar railings with integrated low-voltage stair and post lighting.",
      highlights: [
        "Powder-coated aluminum, stainless cable & wood railings",
        "Rot repair, joist sistering, and ledger waterproofing fixes",
        "Low-voltage step lights and post-cap lighting",
      ],
      imageFilename: "service-railings-stairs.jpg",
      imageAlt: "Custom deck stairs, black aluminum railings, and stair lighting in Seattle",
    },
  ] as ServiceSummary[],

  materials: [
    {
      name: "Trex",
      category: "Capped Composite",
      summary:
        "Trex Enhance, Select, and Transcend lines offer strong fade resistance, slip-resistant grain textures, and hidden clip fastening that hold up well in shaded Seattle yards.",
      bestFor: "Homeowners wanting proven composite durability and broad color choices.",
    },
    {
      name: "TimberTech / AZEK",
      category: "Capped Polymer (PVC) & Composite",
      summary:
        "TimberTech Advanced PVC (AZEK) contains zero wood flour in the core, giving top moisture and mold resistance for damp, tree-covered lots across Ravenna, Magnolia, and West Seattle.",
      bestFor: "Shaded or high-moisture lots where maximum rot and algae resistance matters.",
    },
    {
      name: "Fiberon",
      category: "Capped Composite",
      summary:
        "Four-sided or three-sided PermaTech capping resists moisture absorption and staining while offering natural multi-tonal cedar and driftwood finishes.",
      bestFor: "Balanced value with realistic hardwood grain aesthetics.",
    },
    {
      name: "Deckorators",
      category: "Mineral-Based Composite",
      summary:
        "Mineral-based Surestone boards expand and contract less than standard composites and offer strong traction in wet Pacific Northwest conditions.",
      bestFor: "Low-clearance decks, steps, and projects near water or heavy rain exposure.",
    },
    {
      name: "Western Red Cedar",
      category: "Natural Pacific Northwest Wood",
      summary:
        "Locally sourced tight-knot or clear vertical grain cedar delivers warm natural color and crisp craftsmanship. Paired with penetrating oil stain and proper joist tape, it lasts for years.",
      bestFor: "Classic Seattle Craftsman homes and homeowners who want real wood underfoot.",
    },
    {
      name: "Aluminum, Cable & Wood Railings",
      category: "Guardrails & Low-Voltage Lighting",
      summary:
        "We install powder-coated black aluminum balusters, horizontal stainless steel cable systems for Puget Sound views, custom cedar hog-wire or wood railings, and transformer-driven stair lights.",
      bestFor: "Meeting Seattle 36-inch guardrail codes while preserving backyard or water views.",
    },
  ] as MaterialBrand[],

  reviews: [
    {
      id: "review-allen-lai",
      quote: "Konstantin is very responsive and knowledgeable.",
      author: "Allen Lai",
      platform: "Google",
      rating: 5,
      projectContext: "Verified Google Review",
    },
    {
      id: "review-andrew-s",
      quote:
        "I have used their services twice already and cannot recommend them highly enough.",
      author: "Andrew S.",
      platform: "Google",
      rating: 5,
      projectContext: "Repeat Seattle Client",
    },
    {
      id: "review-jeff-m",
      quote: "Really happy with the whole project!",
      author: "Jeff M.",
      platform: "Thumbtack",
      rating: 5,
      projectContext: "Verified Thumbtack Review",
    },
    {
      id: "review-emily-p",
      quote: "Konstantin built a beautiful new deck for me.",
      author: "Emily P.",
      platform: "Thumbtack",
      rating: 5,
      projectContext: "Custom Deck Build",
    },
  ] as ReviewItem[],

  faqs: [
    {
      question: "Do I need a permit to build or replace a deck in Seattle?",
      answer:
        "In Seattle, an SDCI building permit is generally required if any part of the deck is more than 18 inches above grade, or if it is located in an Environmentally Critical Area (ECA) such as a steep slope. Simple low-to-the-ground platforms under 18 inches and basic like-for-like board replacements often qualify for exemptions, and we review your lot specifics during the on-site walkthrough.",
    },
    {
      question: "Is composite decking or Western Red Cedar better for Seattle rain?",
      answer:
        "Both perform well when framed with proper drainage and butyl joist tape, so the choice comes down to maintenance and look. Capped composite and PVC brands like Trex and TimberTech / AZEK never need staining and resist rot in damp, shaded yards, while Western Red Cedar costs less up front and looks authentic on Craftsman homes if you oil it every 2 to 3 years.",
    },
    {
      question: "Can you resurface my existing deck framing instead of a full replacement?",
      answer:
        "Yes, if the ledger board, concrete footings, posts, beams, and joists are structurally sound and meet current span and spacing requirements for composite or cedar. During your free on-site estimate, Konstantin inspects the framing underneath and tells you honestly whether resurfacing is safe or if a full rebuild makes better financial sense.",
    },
    {
      question: "How long does it take to build a deck in Seattle?",
      answer:
        "Most standard backyard deck builds or replacements take 4 to 10 working days on site once materials are delivered and any required Seattle SDCI permit is issued. Smaller stair, railing, or resurfacing jobs often wrap up in 2 to 4 days, and we give you a clear start date and schedule before work begins.",
    },
    {
      question: "How much does a new deck cost in Seattle?",
      answer:
        "Deck pricing in Seattle depends on square footage, elevation off the ground, demolition of an old structure, material choice (cedar vs. composite or PVC), stair runs, railing style, and permit engineering if required. Because no two Seattle lots are identical, we provide free on-site estimates with a written, itemized scope so you see exact labor and material costs up front.",
    },
    {
      question: "Are you licensed, bonded, and insured in Washington State?",
      answer:
        "Yes. Seattle Premium Decks is a licensed, bonded, and insured Washington State general contractor under license number SEATTPD749L2. You can verify our active registration directly through the Washington State Department of Labor & Industries (L&I) website at any time.",
    },
    {
      question: "What is the fastest way to get a deck estimate?",
      answer:
        "Call (206) 350-2525 or text a few photos of your backyard or existing deck along with rough dimensions and your Seattle neighborhood. Konstantin responds quickly to discuss ballpark options and schedule a free on-site walkthrough for a firm written quote.",
    },
  ] as FaqItem[],
} as const;
