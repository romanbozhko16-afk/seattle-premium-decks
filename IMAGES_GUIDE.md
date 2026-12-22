# Client Photos Guide (`public/images/projects/`)

The site currently loads optimized Seattle deck photography from `public/images/projects/`.
To replace any image with your client's own real jobsite photo, drop a `.jpg` file with the **exact same filename** into `public/images/projects/` and rebuild (`npm run build`) or refresh in dev (`npm run dev`). No code edits are needed.

## Filenames
| Filename | Where It Appears |
| --- | --- |
| `hero-seattle-deck.jpg` | Home page full-bleed hero |
| `about-konstantin-crew.jpg` | `/about` page |
| `service-custom-cedar-deck.jpg` | Home + `/services/custom-decks` |
| `service-composite-deck.jpg` | Home + `/services/composite-decking` |
| `service-deck-replacement.jpg` | Home + `/services/deck-replacement` |
| `service-railings-stairs.jpg` | Home + `/services/deck-repair-railings` |
| `project-1-composite-ballard.jpg` | Home + `/projects` |
| `project-2-cable-railing-west-seattle.jpg` | Home + `/projects` |
| `project-3-cedar-wallingford.jpg` | Home + `/projects` |
| `project-4-resurface-queen-anne.jpg` | Home + `/projects` |
| `project-5-cedar-ravenna.jpg` | Home + `/projects` |
| `project-6-stairs-lighting-magnolia.jpg` | Home + `/projects` |
| `project-7-pvc-madison-park.jpg` | `/projects` |
| `project-8-porch-railing-capitol-hill.jpg` | `/projects` |

## Connecting the Contact Form (Formspree or Web3Forms)
Open `src/data/siteConfig.ts` under `formConfig` (or set `.env.local`):
- **Formspree:** `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID`
- **Web3Forms:** `NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit` and `NEXT_PUBLIC_WEB3FORMS_KEY=YOUR_ACCESS_KEY`
