export interface ServicePageDetail {
  slug: string;
  href: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  intro: string;
  imageFilename: string;
  imageAlt: string;
  schemaServiceType: string;
  includedTitle: string;
  includedItems: { title: string; detail: string }[];
  seattleSpecificTitle: string;
  seattleSpecificPoints: string[];
  materialsUsed: string[];
  faqs: { question: string; answer: string }[];
}

export const servicePages: Record<string, ServicePageDetail> = {
  "custom-decks": {
    slug: "custom-decks",
    href: "/services/custom-decks",
    metaTitle: "Custom Wood & Cedar Deck Builder in Seattle, WA",
    metaDescription:
      "Custom Western Red Cedar decks built in Seattle, WA by licensed contractor Seattle Premium Decks (#SEATTPD749L2). Waterproofed framing and free on-site estimates.",
    h1: "Custom Wood & Cedar Decks in Seattle",
    subtitle:
      "Western Red Cedar decks framed properly so they last through Seattle rain.",
    intro:
      "A wood deck in Seattle only lasts as long as the frame underneath it. We build from the footings up with pressure-treated Douglas fir, butyl joist tape, stainless screws, and metal flashing at the house wall so water never rots your siding.",
    imageFilename: "service-custom-cedar-deck.jpg",
    imageAlt: "Custom Western Red Cedar deck built in Seattle, WA",
    schemaServiceType: "Custom Wood and Cedar Deck Construction",
    includedTitle: "What We Build",
    includedItems: [
      {
        title: "Western Red Cedar Boards",
        detail:
          "Tight-knot or clear cedar, spaced cleanly for rain drainage and airflow.",
      },
      {
        title: "Taped Framing",
        detail:
          "Pressure-treated posts, beams, and joists sealed with butyl tape so screw holes stay dry.",
      },
      {
        title: "Flashed House Attachment",
        detail:
          "Waterproof membrane, metal Z-flashing behind siding, and code-compliant bolts.",
      },
      {
        title: "Stairs, Benches & Privacy Walls",
        detail:
          "Wide yard steps, built-in cedar benches, and slatted screens sized for Seattle lots.",
      },
    ],
    seattleSpecificTitle: "Built for Seattle Weather",
    seattleSpecificPoints: [
      "Stainless screws so cedar stays clean with no black rust streaks.",
      "Concrete footings built for wet Seattle soil and sloped yards.",
      "Familiar with Seattle SDCI deck permits, setbacks, and railing codes.",
      "Simple staining tips so your cedar keeps its warm color.",
    ],
    materialsUsed: [
      "Western Red Cedar (Tight-Knot & Clear)",
      "Pressure-Treated Douglas Fir Framing",
      "Butyl Joist Tape & Metal Flashing",
      "Simpson Strong-Tie Connectors",
      "Cedar, Aluminum, or Hog-Wire Railings",
    ],
    faqs: [
      {
        question: "How long does a cedar deck last in Seattle?",
        answer:
          "With joist tape, good airflow underneath, and oil stain every 2 to 3 years, a cedar deck in Seattle lasts 15 to 25 years.",
      },
      {
        question: "Tight-knot cedar or clear cedar?",
        answer:
          "Tight-knot cedar costs less and has natural knots. Clear cedar is smoother barefoot with almost no knots, at a higher material price.",
      },
      {
        question: "Do I need a permit for a low cedar deck in Seattle?",
        answer:
          "Most uncovered decks under 18 inches off the ground do not need an SDCI permit unless your lot is in an ECA steep-slope zone. We check your yard during the free visit.",
      },
    ],
  },

  "composite-decking": {
    slug: "composite-decking",
    href: "/services/composite-decking",
    metaTitle: "Composite Deck Builder Seattle | Trex, TimberTech & Fiberon",
    metaDescription:
      "Licensed Seattle composite deck builder installing Trex, TimberTech / AZEK, Fiberon, and Deckorators. Hidden fasteners, joist tape, and free estimates. Call (206) 350-2525.",
    h1: "Composite & PVC Decking in Seattle",
    subtitle:
      "Trex, TimberTech / AZEK, Fiberon, and Deckorators decks that never need staining.",
    intro:
      "Composite and PVC decking skips the sanding, staining, and splinters. We frame joists tighter so boards feel solid underfoot, tape every joist, use hidden fasteners, and finish the edges with clean picture-frame trim.",
    imageFilename: "service-composite-deck.jpg",
    imageAlt: "Composite deck with black aluminum railings in Seattle, WA",
    schemaServiceType: "Composite and PVC Deck Construction",
    includedTitle: "How We Install Composite",
    includedItems: [
      {
        title: "Solid Joist Spacing",
        detail:
          "12-inch spacing on stairs and brand-spec spacing on decks so boards never bounce.",
      },
      {
        title: "Hidden Fasteners & Clean Borders",
        detail:
          "No visible screw heads on the walking surface, plus solid border boards and matching fascia.",
      },
      {
        title: "Drainage & Airflow",
        detail:
          "Clean gaps and under-deck airflow to cut down moss in shaded Seattle yards.",
      },
      {
        title: "Protected Wood Frame",
        detail:
          "Composite lasts 25 to 50 years, so we seal the wood frame underneath with butyl tape and flashing.",
      },
    ],
    seattleSpecificTitle: "Picking the Right Board for Seattle",
    seattleSpecificPoints: [
      "TimberTech AZEK PVC has zero wood in the core, making it great for damp, shaded yards.",
      "Deckorators mineral boards give strong wet-foot grip on steps in winter rain.",
      "Trex and Fiberon offer proven durability, wide color choices, and strong warranties.",
      "We bring real board samples to your free walkthrough so you can check colors next to your house.",
    ],
    materialsUsed: [
      "Trex (Enhance, Select, Transcend)",
      "TimberTech / AZEK (Composite & PVC)",
      "Fiberon",
      "Deckorators (Mineral-Based)",
      "Hidden Clips & Color-Matched Fascia",
    ],
    faqs: [
      {
        question: "Is composite decking slippery in Seattle rain?",
        answer:
          "Modern composite and mineral boards have textured grain for grip and are usually less slippery than wet mossy wood. Rinsing off pine needles once or twice a year keeps traction strong.",
      },
      {
        question: "What is the difference between composite and PVC (AZEK)?",
        answer:
          "Composite mixes wood fibers and plastic inside a tough cap. PVC like TimberTech AZEK has zero wood inside, so it resists moisture even better in heavy shade.",
      },
      {
        question: "Can you put composite boards on my old wood frame?",
        answer:
          "Yes, if the footings, beams, ledger, and joists are rot-free and spaced properly. We check the frame first and give you an honest answer.",
      },
    ],
  },

  "deck-replacement": {
    slug: "deck-replacement",
    href: "/services/deck-replacement",
    metaTitle: "Deck Replacement & Resurfacing in Seattle, WA",
    metaDescription:
      "Full deck tear-downs, rebuilds, and deck resurfacing in Seattle, WA. Honest framing checks, clean haul-away, and written estimates. WA Lic #SEATTPD749L2.",
    h1: "Deck Replacement & Resurfacing in Seattle",
    subtitle:
      "We check your frame first: resurface if it is solid, or tear out and rebuild if rot has set in.",
    intro:
      "Before quoting, we crawl underneath and check your footings, posts, joists, and ledger board. If the structure is solid, resurfacing saves you thousands. If it is rotted or unsafe, we tear it down, haul everything away, and build it right.",
    imageFilename: "service-deck-replacement.jpg",
    imageAlt: "Replaced backyard composite deck with dual stairs and wood railing in Seattle, WA",
    schemaServiceType: "Deck Replacement and Resurfacing",
    includedTitle: "Replacement or Resurfacing",
    includedItems: [
      {
        title: "Honest Frame Check",
        detail:
          "We inspect joists, posts, footings, and house flashing before recommending a rebuild or resurface.",
      },
      {
        title: "Full Demo & Haul-Away",
        detail:
          "Old boards, stairs, and railings removed cleanly, with a magnet sweep for nails.",
      },
      {
        title: "Deck Resurfacing",
        detail:
          "When framing is solid, we reinforce weak spots, add joist tape, and install new composite or cedar boards.",
      },
      {
        title: "Safety & Code Fixes",
        detail:
          "Fixing bad ledger flashing, shaky railings, and old stair stringers to current Seattle code.",
      },
    ],
    seattleSpecificTitle: "What Usually Fails on Old Seattle Decks",
    seattleSpecificPoints: [
      "Missing metal flashing at the house wall causing hidden siding and ledger rot.",
      "Wood posts buried directly in wet dirt instead of sitting on concrete footings.",
      "Wide 24-inch joist spacing that bounces under new composite boards.",
      "Loose rail posts attached with old lag screws instead of proper hardware.",
    ],
    materialsUsed: [
      "Pressure-Treated Framing",
      "Trex, TimberTech / AZEK, Fiberon & Deckorators",
      "Western Red Cedar",
      "Butyl Joist Tape & Metal Flashing",
      "Aluminum, Cable, or Wood Railings",
    ],
    faqs: [
      {
        question: "How do I know if I can resurface instead of replacing?",
        answer:
          "Resurfacing works when the footings, posts, beams, ledger, and joists are dry and solid. If the framing is rotted, a full rebuild is safer and better value.",
      },
      {
        question: "Do you tear down and haul away the old deck?",
        answer:
          "Yes. Demolition, dump fees, and full yard cleanup are included in our written quote.",
      },
      {
        question: "Can we change the size or stairs during a rebuild?",
        answer:
          "Yes. A full tear-out is the best time to widen stairs, add space for a grill, or switch to composite decking.",
      },
    ],
  },

  "deck-repair-railings": {
    slug: "deck-repair-railings",
    href: "/services/deck-repair-railings",
    metaTitle: "Deck Repair, Stairs, Railings & Lighting in Seattle, WA",
    metaDescription:
      "Deck repairs, stair rebuilds, aluminum & cable railings, and 12V step lighting in Seattle, WA. Licensed contractor #SEATTPD749L2. Call (206) 350-2525.",
    h1: "Deck Repairs, Stairs, Railings & Lighting in Seattle",
    subtitle:
      "Safe stairs, rot repairs, aluminum or cable railings, and low-voltage step lights.",
    intro:
      "You do not always need a whole new deck to make your backyard safe and clean again. We fix rotted framing, rebuild shaky stairs, upgrade old railings, and wire clean 12V step lights for dark Seattle evenings.",
    imageFilename: "service-railings-stairs.jpg",
    imageAlt: "Composite deck stairs with black aluminum railings and LED step lights in Seattle, WA",
    schemaServiceType: "Deck Repair, Stair Construction, Railings, and Lighting",
    includedTitle: "Repairs & Upgrades",
    includedItems: [
      {
        title: "Aluminum, Cable & Wood Railings",
        detail:
          "Black aluminum balusters, stainless steel cable for open views, hog-wire, or classic wood railings.",
      },
      {
        title: "New Deck Stairs",
        detail:
          "Solid stair stringers, slip-resistant treads, graspable handrails, and concrete landing pads.",
      },
      {
        title: "Rot & Structural Fixes",
        detail:
          "Swapping rotted boards, reinforcing joists, fixing house flashing, and replacing failing post bases.",
      },
      {
        title: "12V Step & Rail Lights",
        detail:
          "Hidden low-voltage wiring for stair and post lights on an automatic dusk-to-dawn timer.",
      },
    ],
    seattleSpecificTitle: "Why Stairs & Railings Wear Out First",
    seattleSpecificPoints: [
      "Stair stringers resting on dirt soak up rain and rot from the bottom step up.",
      "Old wood railings trap water in flat joints and loosen over time.",
      "Step lights make dark Pacific Northwest winters much safer.",
      "All railings are built to Seattle height, spacing, and handrail rules.",
    ],
    materialsUsed: [
      "Black Powder-Coated Aluminum Railings",
      "316 Stainless Steel Cable Railings",
      "Western Red Cedar & Hog-Wire Panels",
      "Pressure-Treated Stringers & Composite/Cedar Treads",
      "12V LED Step & Post Lighting",
    ],
    faqs: [
      {
        question: "Can you replace just my railings or stairs?",
        answer:
          "Yes. As long as the main deck frame is solid, we regularly replace railings or rebuild stairs on their own.",
      },
      {
        question: "Do stainless cable railings rust in Seattle?",
        answer:
          "We use 316 marine-grade stainless steel cables and fittings made for damp coastal air, so they stay clean and rust-free.",
      },
      {
        question: "How is low-voltage deck lighting powered?",
        answer:
          "A weatherproof transformer plugs into an exterior GFCI outlet, all wires stay hidden, and lights turn on automatically at dusk.",
      },
    ],
  },
};
