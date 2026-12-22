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
      "Custom Western Red Cedar and wood decks built in Seattle, WA by licensed contractor Seattle Premium Decks (#SEATTPD749L2). Waterproofed framing and free on-site quotes.",
    h1: "Custom Wood & Cedar Deck Builder in Seattle, WA",
    subtitle:
      "Real Western Red Cedar decks framed to handle 9 months of Pacific Northwest rain without premature rot.",
    intro:
      "A wood deck in Seattle only lasts as long as the framing and flashing underneath it. We build custom cedar decks from the footings up using pressure-treated Douglas fir framing, butyl joist tape, stainless steel fasteners, and clean Z-flashing at the house ledger so water drains away from your siding and structure.",
    imageFilename: "service-custom-cedar-deck.jpg",
    imageAlt: "Custom Western Red Cedar deck built in Seattle, WA",
    schemaServiceType: "Custom Wood and Cedar Deck Construction",
    includedTitle: "What Goes Into Every Custom Wood Deck Build",
    includedItems: [
      {
        title: "Western Red Cedar Decking",
        detail:
          "Available in tight-knot or clear vertical grain boards, milled straight and spaced properly for rain runoff and seasonal wood movement.",
      },
      {
        title: "Protected Structural Framing",
        detail:
          "Ground-contact pressure-treated posts, beams, and joists topped with self-healing butyl joist tape to seal screw holes against standing water.",
      },
      {
        title: "Proper Ledger Waterproofing",
        detail:
          "Self-adhering membrane, metal Z-flashing tucked behind house siding, and structural ledger lags or through-bolts per Seattle code.",
      },
      {
        title: "Custom Stairs, Benches & Privacy Screens",
        detail:
          "Wide entry steps, wrap-around stairs, built-in cedar benches, and slatted privacy walls sized for tight Seattle city lots.",
      },
    ],
    seattleSpecificTitle: "Built Specifically for Seattle Yards & Climate",
    seattleSpecificPoints: [
      "Stainless steel or coated deck screws to stop black tannin streaks on Western Red Cedar.",
      "Footings dug to frost and load specs for Seattle clay, fill soil, and sloped backyards.",
      "Familiarity with Seattle SDCI deck permit rules, property-line setbacks, and guardrail height requirements.",
      "Pre-staining advice and realistic maintenance guidance so your cedar holds its color in wet winters.",
    ],
    materialsUsed: [
      "Kiln-Dried Western Red Cedar (Tight-Knot & Clear)",
      "Pressure-Treated Douglas Fir Framing",
      "Butyl Joist & Beam Tape",
      "Simpson Strong-Tie Galvanized & Stainless Connectors",
      "Cedar, Aluminum, or Hog-Wire Railing Systems",
    ],
    faqs: [
      {
        question: "How long does a Western Red Cedar deck last in Seattle?",
        answer:
          "With proper airflow underneath, butyl joist tape, and a penetrating oil stain reapplied every 2 to 3 years, a well-built cedar deck in Seattle typically lasts 15 to 25 years.",
      },
      {
        question: "Should I pick tight-knot cedar or clear cedar?",
        answer:
          "Tight-knot cedar gives a warm rustic look at a lower cost and holds up well structurally. Clear cedar has very few knots, stays smoother barefoot, and costs more per linear foot.",
      },
      {
        question: "Can you build a ground-level cedar deck without a permit in Seattle?",
        answer:
          "In many non-ECA Seattle lots, an uncovered deck under 18 inches above grade does not require an SDCI building permit, though setback rules can still apply. We check your yard elevation during the free site visit.",
      },
    ],
  },

  "composite-decking": {
    slug: "composite-decking",
    href: "/services/composite-decking",
    metaTitle: "Composite Deck Builder Seattle | Trex, TimberTech & Fiberon",
    metaDescription:
      "Licensed Seattle composite deck builder installing Trex, TimberTech / AZEK, Fiberon, and Deckorators. Hidden fasteners, joist tape, and free estimates. Call (206) 350-2525.",
    h1: "Composite & PVC Decking Installation in Seattle, WA",
    subtitle:
      "Low-maintenance Trex, TimberTech / AZEK, Fiberon, and Deckorators decks engineered for damp, shaded Seattle yards.",
    intro:
      "Composite and capped polymer decking solves the biggest headache Seattle homeowners face: constant sanding, staining, and replacing rotted boards. Because composite boards behave differently than lumber, we frame joists on tighter centers, install full joist tape, use manufacturer-approved hidden fasteners, and finish every perimeter with crisp picture-frame borders.",
    imageFilename: "service-composite-deck.jpg",
    imageAlt: "Composite deck installation using Trex and TimberTech boards in Seattle",
    schemaServiceType: "Composite and PVC Deck Construction",
    includedTitle: "Composite Installation Standards That Prevent Problems",
    includedItems: [
      {
        title: "12-Inch or 16-Inch On-Center Framing",
        detail:
          "We frame stairs at 12 inches on center and main decks to exact brand span charts so boards never bounce or sag.",
      },
      {
        title: "Hidden Clips & Picture-Frame Borders",
        detail:
          "Clean fastener-free walking surfaces with solid square-edge perimeter boards, mitered corners, and color-matched fascia.",
      },
      {
        title: "Drainage & Airflow Detailing",
        detail:
          "Proper board gapping and under-deck ventilation to reduce moss buildup in shaded yards under Douglas firs and maples.",
      },
      {
        title: "Full Moisture Protection on Substructure",
        detail:
          "Composite boards last 25 to 50 years, so the wood framing underneath gets butyl joist tape and proper metal flashing to match.",
      },
    ],
    seattleSpecificTitle: "Why Material Choice Matters in Seattle",
    seattleSpecificPoints: [
      "Capped polymer (PVC) lines like TimberTech AZEK have zero wood fibers in the core, making them ideal for heavily shaded or low-clearance lots.",
      "Mineral-based Deckorators boards provide high wet-foot traction on steps and porches during winter rain.",
      "Trex Transcend and Select offer reliable slip resistance, wide color selection, and solid long-term manufacturer warranties.",
      "We bring real board samples to your on-site estimate so you can check colors in natural Seattle daylight against your siding.",
    ],
    materialsUsed: [
      "Trex (Enhance, Select, Transcend)",
      "TimberTech / AZEK (Prime+, Reserve, Vintage PVC)",
      "Fiberon (Good Life, Sanctuary, Promenade)",
      "Deckorators (Voyage & Vault Mineral-Based)",
      "Hidden Fasteners, Cortex Plugs & Color-Matched Fascia",
    ],
    faqs: [
      {
        question: "Does composite decking get slippery in Seattle rain?",
        answer:
          "Modern capped composite and mineral-based boards have embossed grain patterns designed for wet traction, and they are generally less slippery than wet mossy wood. Keeping pine needles and algae rinsed off once or twice a year keeps grip strong.",
      },
      {
        question: "What is the difference between composite and PVC (AZEK) decking?",
        answer:
          "Standard composite blends recycled wood fibers with plastic inside a protective polymer cap. Capped PVC like TimberTech AZEK contains no wood flour at all, which gives extra moisture resistance in wet, shaded Seattle yards.",
      },
      {
        question: "Can you install Trex or TimberTech over my old wood framing?",
        answer:
          "Only if your existing joists, beams, ledger, and footings are completely rot-free and spaced properly (usually 16 inches on center for decks and 12 inches for stairs). We inspect your frame first and tell you straight whether resurfacing makes sense.",
      },
    ],
  },

  "deck-replacement": {
    slug: "deck-replacement",
    href: "/services/deck-replacement",
    metaTitle: "Deck Replacement & Resurfacing in Seattle, WA",
    metaDescription:
      "Full deck tear-downs, structural rebuilds, and deck resurfacing in Seattle, WA. Honest framing inspections, clean haul-away, and written itemized quotes. WA Lic #SEATTPD749L2.",
    h1: "Deck Replacement & Resurfacing in Seattle, WA",
    subtitle:
      "Honest structural inspections first: resurface when your framing is solid, or tear out and rebuild right when rot has set in.",
    intro:
      "Many Seattle decks built 15 to 25 years ago look tired on top, and some hide serious ledger rot or undersized footings underneath. We inspect your substructure thoroughly before quoting. If the frame is sound and up to current span standards, resurfacing saves you thousands. If the structure is compromised, we demo the old deck cleanly, haul everything away, and build a new deck that meets modern Seattle standards.",
    imageFilename: "service-deck-replacement.jpg",
    imageAlt: "Old deck replacement and resurfacing project in Seattle, WA",
    schemaServiceType: "Deck Replacement and Resurfacing",
    includedTitle: "Replacement vs. Resurfacing: What We Handle",
    includedItems: [
      {
        title: "Full Substructure Inspection",
        detail:
          "We probe joists, beam pockets, post bases, concrete piers, and the house ledger board for hidden moisture damage before recommending a path.",
      },
      {
        title: "Clean Tear-Out & Disposal",
        detail:
          "Complete demolition of old decking, railings, and stairs, nail-sweeping your yard, and hauling all debris away.",
      },
      {
        title: "Smart Deck Resurfacing",
        detail:
          "When existing framing passes inspection, we sister any weak joists, add blocking, apply butyl joist tape, and install fresh composite or cedar boards and railings.",
      },
      {
        title: "Code & Safety Upgrades",
        detail:
          "Upgrading outdated ledger attachments, weak stair stringers, and wobbly guardrails to current Seattle structural and safety requirements.",
      },
    ],
    seattleSpecificTitle: "Common Issues We Find on Older Seattle Decks",
    seattleSpecificPoints: [
      "Missing or improperly tucked metal flashing above the ledger board causing siding and rim-joist rot.",
      "Posts buried directly in wet soil instead of elevated on galvanized post bases above concrete footings.",
      "Undersized beams or 24-inch joist spacing that flexes under modern composite decking.",
      "Old rail posts notched too thin and secured only with lag screws instead of structural hold-downs.",
    ],
    materialsUsed: [
      "Pressure-Treated Structural Replacement Framing",
      "Trex, TimberTech / AZEK, Fiberon & Deckorators",
      "Western Red Cedar Boards & Trim",
      "Butyl Joist Tape & Metal Z-Flashing",
      "Aluminum, Cable, or Cedar Railing Upgrades",
    ],
    faqs: [
      {
        question: "How do I know if my deck can be resurfaced instead of fully replaced?",
        answer:
          "Resurfacing works when the concrete footings, posts, beams, ledger board, and joists are solid, dry, and properly spaced. If more than a small section of framing has rot or if the ledger lacks proper flashing, a full rebuild is usually safer and better value.",
      },
      {
        question: "Do you handle demolition and hauling away the old deck?",
        answer:
          "Yes. Full demolition, sorting, dump fees, and final magnet cleanup of nails and screws are included in our written replacement quotes.",
      },
      {
        question: "Can we change the deck layout or expand it during a replacement?",
        answer:
          "Yes. A full tear-out is the easiest time to widen stairs, add a grilling bump-out, shift railing lines for better views, or switch from cedar to low-maintenance composite.",
      },
    ],
  },

  "deck-repair-railings": {
    slug: "deck-repair-railings",
    href: "/services/deck-repair-railings",
    metaTitle: "Deck Repair, Stairs, Railings & Lighting in Seattle, WA",
    metaDescription:
      "Structural deck repairs, stair rebuilds, aluminum & cable railings, and low-voltage deck lighting in Seattle, WA. Licensed contractor #SEATTPD749L2. Call (206) 350-2525.",
    h1: "Deck Repairs, Stairs, Railings & Lighting in Seattle, WA",
    subtitle:
      "Targeted structural fixes, rock-solid deck stairs, modern aluminum or cable railings, and low-voltage lighting.",
    intro:
      "You do not always need a brand-new deck to make your backyard safe and sharp again. We handle targeted structural repairs, rotted stair stringer replacements, ledger flashing corrections, and full railing upgrades across Seattle, along with clean low-voltage step and post lighting for dark winter evenings.",
    imageFilename: "service-railings-stairs.jpg",
    imageAlt: "Custom deck stairs, aluminum railings, and low-voltage lighting in Seattle",
    schemaServiceType: "Deck Repair, Stair Construction, Railings, and Lighting",
    includedTitle: "Repairs, Railings & Upgrade Services",
    includedItems: [
      {
        title: "Aluminum, Cable & Wood Railings",
        detail:
          "Powder-coated aluminum balusters, horizontal stainless steel cable systems for view lots, cedar hog-wire panels, and traditional wood railings.",
      },
      {
        title: "Deck Stair Rebuilds",
        detail:
          "Replacing bouncy or rotted stringers, cracked treads, and loose handrails with solid, code-compliant stair runs and concrete landing pads.",
      },
      {
        title: "Structural & Rot Repairs",
        detail:
          "Replacing rotted boards, sistering damaged joists, adding lateral tension ties, correcting ledger flashing, and swapping failing post bases.",
      },
      {
        title: "Low-Voltage Deck & Stair Lighting",
        detail:
          "Cleanly concealed 12V wiring for stair riser lights, under-rail glow strips, and post-cap lights on a dusk-to-dawn photocell timer.",
      },
    ],
    seattleSpecificTitle: "Why Seattle Stairs & Railings Fail First",
    seattleSpecificPoints: [
      "Stair stringers sitting directly on dirt or wet lawn wick moisture upward and rot from the bottom step first.",
      "Older wooden railings trap water at flat horizontal joints and loosen within 10 years unless built with proper post hardware.",
      "Dark Pacific Northwest winters make low-voltage stair riser lighting one of the most practical safety upgrades you can add.",
      "We verify guardrail height (36 inches for residential decks), 4-inch baluster spacing, and graspable stair handrails.",
    ],
    materialsUsed: [
      "Powder-Coated Aluminum Railing Systems",
      "316 Marine-Grade Stainless Cable Railings",
      "Western Red Cedar & Black Hog-Wire Panels",
      "Pressure-Treated Stair Stringers & Composite/Cedar Treads",
      "12V Low-Voltage LED Step, Under-Rail & Post Lights",
    ],
    faqs: [
      {
        question: "Can you replace just my deck railings or stairs without replacing the whole deck?",
        answer:
          "Yes. As long as the rim joists and framing supporting the rail posts or stair attachment are structurally sound (or can be reinforced cleanly), we regularly upgrade railings and rebuild stairs as standalone projects.",
      },
      {
        question: "Do stainless steel cable railings rust in Seattle?",
        answer:
          "We use 316 marine-grade stainless steel cables and fittings built for coastal Puget Sound air. Occasional rinsing keeps the hardware clean and corrosion-free.",
      },
      {
        question: "How does low-voltage deck lighting get powered?",
        answer:
          "We mount a weatherproof low-voltage transformer plugged into an existing exterior GFCI outlet, hide all wiring inside posts and under joists, and set up an automatic dusk-to-dawn timer.",
      },
    ],
  },
};
