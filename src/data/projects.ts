export type ProjectCategory = "Composite" | "Cedar" | "Stairs & Railings";

export interface ProjectItem {
  id: string;
  title: string;
  neighborhood: string;
  category: ProjectCategory;
  material: string;
  size: string;
  scope: string;
  details: string[];
  imageFilename: string;
  imageAlt: string;
  featured: boolean;
}

export const HERO_IMAGE = {
  filename: "hero-seattle-deck.jpg",
  alt: "Custom Seattle composite and cedar deck built by Seattle Premium Decks",
  recommendedSize: "1920 x 1200 px (16:10 landscape)",
};

export const ABOUT_IMAGE = {
  filename: "about-konstantin-crew.jpg",
  alt: "Konstantin and Seattle Premium Decks framing a residential deck in Seattle",
  recommendedSize: "1400 x 1050 px (4:3 landscape)",
};

export const projectsData: ProjectItem[] = [
  {
    id: "ballard-composite-build",
    title: "Elevated Composite Deck & Black Aluminum Railing",
    neighborhood: "Ballard",
    category: "Composite",
    material: "Capped Composite + Breaker Board + Aluminum Railing",
    size: "360 sq ft",
    scope:
      "Elevated composite deck built with hidden fasteners, a clean contrasting breaker board down the center, and powder-coated black aluminum guardrails.",
    details: [
      "Hidden fastener installation with tight board spacing for Seattle rain",
      "Contrasting perpendicular breaker board to eliminate butt joints",
      "Powder-coated black aluminum railing preserving hillside views",
    ],
    imageFilename: "project-1-composite-ballard.jpg",
    imageAlt: "Elevated composite deck with breaker board and black aluminum railings in Seattle",
    featured: true,
  },
  {
    id: "west-seattle-cable-view-deck",
    title: "West Seattle View Deck with Stainless Cable Railings",
    neighborhood: "West Seattle",
    category: "Stairs & Railings",
    material: "Trex Transcend + Stainless Steel Cable Railing",
    size: "420 sq ft",
    scope:
      "Second-story replacement deck engineered for Puget Sound wind exposure, opening up water views with horizontal stainless steel cable railings.",
    details: [
      "Heavy structural posts and Simpson Strong-Tie hardware",
      "Marine-grade 316 stainless steel cable infill",
      "Wide landing stairs leading down to backyard patio",
    ],
    imageFilename: "project-2-cable-railing-west-seattle.jpg",
    imageAlt: "Elevated view deck with stainless steel cable railings in West Seattle",
    featured: true,
  },
  {
    id: "wallingford-western-red-cedar",
    title: "Craftsman Western Red Cedar Backyard Deck",
    neighborhood: "Wallingford",
    category: "Cedar",
    material: "Kiln-Dried Western Red Cedar",
    size: "280 sq ft",
    scope:
      "Custom cedar deck matched to a 1920s Wallingford Craftsman home, featuring tight-knot cedar decking, custom wood handrail, and privacy lattice skirting.",
    details: [
      "Butyl joist tape on all joists and double beams",
      "Stainless steel trim-head screws to prevent rust streaks",
      "Finished with penetrating oil stain for Seattle rain protection",
    ],
    imageFilename: "project-3-cedar-wallingford.jpg",
    imageAlt: "Custom Western Red Cedar Craftsman deck in Wallingford, Seattle",
    featured: true,
  },
  {
    id: "queen-anne-resurface-stairs",
    title: "Composite Deck, Dual Stairs & Stained Cedar Railing",
    neighborhood: "Queen Anne",
    category: "Composite",
    material: "Gray Composite Decking + Stained Wood Railing & Lattice",
    size: "240 sq ft + Dual Stairs",
    scope:
      "Backyard deck rebuild featuring low-maintenance gray composite boards and stair treads, dual access staircases, stained wood guardrails, and matching lattice skirting.",
    details: [
      "Dual composite staircases with solid risers and concrete landing",
      "Stained wood railings, balusters, and crisp privacy lattice skirting",
      "Moisture-protected pressure-treated framing built for Seattle weather",
    ],
    imageFilename: "project-4-resurface-queen-anne.jpg",
    imageAlt: "Gray composite backyard deck with dual stairs, stained wood railing, and lattice skirting in Seattle",
    featured: true,
  },
  {
    id: "ravenna-shaded-cedar-rebuild",
    title: "Shaded Backyard Cedar Rebuild & Built-In Bench",
    neighborhood: "Ravenna",
    category: "Cedar",
    material: "Clear Western Red Cedar + Pressure-Treated Frame",
    size: "310 sq ft",
    scope:
      "Replaced a ground-level rotten deck under mature evergreens with improved ground clearance, airflow gaps, wrapped cedar fascia, and integrated corner seating.",
    details: [
      "Gravel drainage bed and elevated concrete pier blocks",
      "3/16-inch board spacing for quick rain drainage and debris drop",
      "Built-in cedar bench with concealed structural brackets",
    ],
    imageFilename: "project-5-cedar-ravenna.jpg",
    imageAlt: "Shaded Western Red Cedar deck with built-in bench in Ravenna, Seattle",
    featured: true,
  },
  {
    id: "magnolia-stairs-lighting",
    title: "Wrap-Around Deck Stairs, Aluminum Railings & Lighting",
    neighborhood: "Magnolia",
    category: "Stairs & Railings",
    material: "Deckorators Mineral Composite + Aluminum Railing",
    size: "190 sq ft + 2 Stair Runs",
    scope:
      "Replaced sagging wood stairs and loose guardrails with slip-resistant mineral composite treads, black aluminum railings, and dusk-to-dawn LED step lights.",
    details: [
      "High-traction mineral composite treads built for wet shoes",
      "Low-voltage transformer wired to under-rail and riser lights",
      "Code-compliant graspable handrails on both stair runs",
    ],
    imageFilename: "project-6-stairs-lighting-magnolia.jpg",
    imageAlt: "Deck stairs with aluminum railings and LED step lighting in Magnolia, Seattle",
    featured: true,
  },
  {
    id: "madison-park-pvc-deck",
    title: "Two-Tone TimberTech AZEK Deck & Fascia Wrap",
    neighborhood: "Madison Park",
    category: "Composite",
    material: "TimberTech AZEK Vintage Collection",
    size: "480 sq ft",
    scope:
      "Full ground-up PVC deck build with dark border framing, zero-wood-core boards for heavy shade protection, and clean mitered stair risers.",
    details: [
      "100% synthetic capped polymer boards with high mold resistance",
      "Color-matched fascia boards and hidden cortex plugs on borders",
      "Built to Seattle SDCI structural plans and inspected",
    ],
    imageFilename: "project-7-pvc-madison-park.jpg",
    imageAlt: "Two-tone TimberTech AZEK PVC deck in Madison Park, Seattle",
    featured: false,
  },
  {
    id: "capitol-hill-porch-railings",
    title: "Craftsman Front Porch Steps & Cedar Hog-Wire Railing",
    neighborhood: "Capitol Hill",
    category: "Stairs & Railings",
    material: "Western Red Cedar + Powder-Coated Hog-Wire Panels",
    size: "145 sq ft",
    scope:
      "Rebuilt front entry stairs and porch perimeter with stained cedar posts, black powder-coated steel mesh panels, and waterproofed porch-to-house flashing.",
    details: [
      "Custom mortised cedar frames around black welded wire panels",
      "Replaced rotted rim joist and front step stringers",
      "Clean curb appeal suited to historic Capitol Hill architecture",
    ],
    imageFilename: "project-8-porch-railing-capitol-hill.jpg",
    imageAlt: "Cedar and black hog-wire porch railing rebuild in Capitol Hill, Seattle",
    featured: false,
  },
];
