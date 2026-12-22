# Client Photos Guide (`public/images/projects/`)

This website automatically detects real client photos placed inside `public/images/projects/`.
You do **not** need to edit any code to replace a placeholder card: drop a JPG photo with the matching filename into `public/images/projects/` and rebuild (`npm run build`) or refresh in dev mode (`npm run dev`).

## Recommended Image Guidelines
- Format: `.jpg` (optimized under 400 KB each for fast Lighthouse performance).
- Orientation: Landscape (horizontal) framing works best across hero, service headers, and gallery cards.
- Next.js automatically optimizes images into WebP/AVIF and crops cleanly with `object-cover` so there is zero layout shift.

## Exact Filenames

### 1. Hero & About Photos
| Filename | Where It Appears | Recommended Size |
| --- | --- | --- |
| `hero-seattle-deck.jpg` | Home page hero section | `1920 x 1200 px` (16:10) |
| `about-konstantin-crew.jpg` | `/about` page (Konstantin / jobsite photo) | `1400 x 1050 px` (4:3) |

### 2. Service Page Header Photos
| Filename | Service Page | Recommended Size |
| --- | --- | --- |
| `service-custom-cedar-deck.jpg` | `/services/custom-decks` | `1400 x 1000 px` |
| `service-composite-deck.jpg` | `/services/composite-decking` | `1400 x 1000 px` |
| `service-deck-replacement.jpg` | `/services/deck-replacement` | `1400 x 1000 px` |
| `service-railings-stairs.jpg` | `/services/deck-repair-railings` | `1400 x 1000 px` |

### 3. Project Gallery Photos (`src/data/projects.ts`)
| Filename | Project Card | Shown On |
| --- | --- | --- |
| `project-1-composite-ballard.jpg` | Elevated Composite Deck & Black Aluminum Railing (Ballard) | Home + `/projects` |
| `project-2-cable-railing-west-seattle.jpg` | West Seattle View Deck with Stainless Cable Railings | Home + `/projects` |
| `project-3-cedar-wallingford.jpg` | Craftsman Western Red Cedar Backyard Deck (Wallingford) | Home + `/projects` |
| `project-4-resurface-queen-anne.jpg` | Deck Resurfacing & Rebuilt Entry Staircase (Queen Anne) | Home + `/projects` |
| `project-5-cedar-ravenna.jpg` | Shaded Backyard Cedar Rebuild & Built-In Bench (Ravenna) | Home + `/projects` |
| `project-6-stairs-lighting-magnolia.jpg` | Wrap-Around Deck Stairs, Aluminum Railings & Lighting (Magnolia) | Home + `/projects` |
| `project-7-pvc-madison-park.jpg` | Two-Tone TimberTech AZEK Deck & Fascia Wrap (Madison Park) | `/projects` |
| `project-8-porch-railing-capitol-hill.jpg` | Craftsman Front Porch Steps & Cedar Hog-Wire Railing (Capitol Hill) | `/projects` |

## Adding More Projects Later
To add new finished projects, drop the photo into `public/images/projects/` and add a new entry to `projectsData` in `src/data/projects.ts`. Set `featured: true` if you want it included in the Home page preview grid.

## Connecting the Contact Form (Formspree or Web3Forms)
Open `src/data/siteConfig.ts` (or set `.env.local` with `NEXT_PUBLIC_FORM_ENDPOINT`):
- **Formspree:** Set `endpoint: "https://formspree.io/f/YOUR_FORM_ID"` and `provider: "formspree"`.
- **Web3Forms:** Set `endpoint: "https://api.web3forms.com/submit"`, `provider: "web3forms"`, and `web3formsAccessKey: "YOUR_ACCESS_KEY"` (or `NEXT_PUBLIC_WEB3FORMS_KEY`).
