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
  alt: "Custom Western Red Cedar deck with built-in bench and privacy screen in Seattle",
  recommendedSize: "1400 x 1050 px (4:3 landscape)",
};

export const projectsData: ProjectItem[] = [
  {
    id: "ballard-composite-build",
    title: "Composite Deck & Black Aluminum Railing",
    neighborhood: "Seattle, WA",
    category: "Composite",
    material: "Composite · Black Aluminum Railing",
    size: "",
    scope:
      "Elevated composite deck with hidden fasteners, a clean center divider board, and black aluminum railings.",
    details: [
      "Hidden fasteners with clean rain drainage gaps",
      "Contrasting center divider board with no butt joints",
      "Black powder-coated aluminum railing",
    ],
    imageFilename: "project-1-composite-ballard.jpg",
    imageAlt: "Elevated composite deck with center divider board and black aluminum railings in Seattle",
    featured: true,
  },
  {
    id: "west-seattle-cable-view-deck",
    title: "Second-Story View Deck & Cable Railing",
    neighborhood: "West Seattle",
    category: "Stairs & Railings",
    material: "Trex Composite · Stainless Cable Railing",
    size: "420 sq ft",
    scope:
      "Second-story composite deck with stainless cable railings that keep the hillside and water view open.",
    details: [
      "Pressure-treated framing with Simpson Strong-Tie hardware",
      "316 stainless steel cable railing",
      "Clean perimeter border and hidden fasteners",
    ],
    imageFilename: "project-2-cable-railing-west-seattle.jpg",
    imageAlt: "Second-story composite deck with stainless steel cable railings in West Seattle",
    featured: true,
  },
  {
    id: "wallingford-western-red-cedar",
    title: "Western Red Cedar Backyard Deck",
    neighborhood: "Wallingford",
    category: "Cedar",
    material: "Western Red Cedar",
    size: "280 sq ft",
    scope:
      "New Western Red Cedar deck with wood railings, wide entry steps, and a concrete landing pad.",
    details: [
      "Butyl joist tape on all joists and beams",
      "Stainless screws to prevent dark streaks on cedar",
      "Sturdy cedar railings and wide yard steps",
    ],
    imageFilename: "project-3-cedar-wallingford.jpg",
    imageAlt: "Western Red Cedar backyard deck with wood railings and steps in Wallingford, Seattle",
    featured: true,
  },
  {
    id: "queen-anne-resurface-stairs",
    title: "Composite Deck, Dual Stairs & Wood Railing",
    neighborhood: "Seattle, WA",
    category: "Composite",
    material: "Gray Composite · Wood Railing & Lattice",
    size: "",
    scope:
      "Gray composite deck with two staircases, stained wood railings, concrete landing, and lattice skirting.",
    details: [
      "Two composite staircases for easy yard access",
      "Stained wood railings and privacy lattice skirting",
      "Weather-protected framing built for Seattle rain",
    ],
    imageFilename: "project-4-resurface-queen-anne.jpg",
    imageAlt: "Gray composite backyard deck with dual stairs, stained wood railing, and lattice skirting in Seattle",
    featured: true,
  },
  {
    id: "ravenna-shaded-cedar-rebuild",
    title: "Ground-Level Cedar Deck & Corner Bench",
    neighborhood: "Ravenna",
    category: "Cedar",
    material: "Western Red Cedar",
    size: "310 sq ft",
    scope:
      "Low cedar deck built in a shaded yard over a gravel drainage bed, with a built-in corner bench.",
    details: [
      "Gravel drainage bed under the frame to prevent rot",
      "Clean board spacing for rain runoff",
      "Built-in L-shaped cedar corner bench",
    ],
    imageFilename: "project-5-cedar-ravenna.jpg",
    imageAlt: "Ground-level Western Red Cedar deck with built-in corner bench in Ravenna, Seattle",
    featured: true,
  },
  {
    id: "magnolia-stairs-lighting",
    title: "Deck Stairs, Aluminum Railings & Step Lights",
    neighborhood: "Magnolia",
    category: "Stairs & Railings",
    material: "Composite Treads · Aluminum Railing · 12V Lights",
    size: "190 sq ft + Stairs",
    scope:
      "New composite deck stairs with black aluminum railings and low-voltage LED step lights on a timer.",
    details: [
      "Slip-resistant composite treads for wet weather",
      "12V LED step lights with hidden wiring",
      "Code-compliant handrails and aluminum guardrails",
    ],
    imageFilename: "project-6-stairs-lighting-magnolia.jpg",
    imageAlt: "Composite deck stairs with black aluminum railings and LED step lights in Magnolia, Seattle",
    featured: true,
  },
  {
    id: "madison-park-pvc-deck",
    title: "Two-Tone PVC Deck & Picture-Frame Border",
    neighborhood: "Madison Park",
    category: "Composite",
    material: "TimberTech AZEK PVC · Aluminum Railing",
    size: "480 sq ft",
    scope:
      "Low-maintenance PVC deck with dark border trim, matching fascia, stairs, and black aluminum railings.",
    details: [
      "All-synthetic PVC boards that resist moisture and mold",
      "Dark picture-frame border and color-matched fascia",
      "Built to Seattle SDCI permit and code specs",
    ],
    imageFilename: "project-7-pvc-madison-park.jpg",
    imageAlt: "Two-tone TimberTech AZEK PVC backyard deck with black aluminum railings in Madison Park, Seattle",
    featured: false,
  },
  {
    id: "capitol-hill-porch-railings",
    title: "Front Porch Steps & Hog-Wire Railing",
    neighborhood: "Capitol Hill",
    category: "Stairs & Railings",
    material: "Western Red Cedar · Black Hog-Wire Panels",
    size: "145 sq ft",
    scope:
      "Rebuilt Craftsman front porch and cedar steps with framed black steel hog-wire railings.",
    details: [
      "Solid cedar steps and porch boards",
      "Black powder-coated hog-wire railing panels",
      "Proper flashing where the porch meets the house",
    ],
    imageFilename: "project-8-porch-railing-capitol-hill.jpg",
    imageAlt: "Rebuilt Craftsman front porch steps with cedar and black hog-wire railings in Capitol Hill, Seattle",
    featured: false,
  },
];
