# Seattle Premium Decks

Website for **Seattle Premium Decks** (WA License `#SEATTPD749L2`), a residential deck builder serving Seattle, WA.

## Stack
- Next.js (App Router, Static Site Generation)
- TypeScript
- Tailwind CSS

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## GitHub Pages Static Export
```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/seattle-premium-decks npm run build
```

## Client Setup
- **Real photos:** Drop JPG files into `public/images/projects/` using the exact filenames listed in `IMAGES_GUIDE.md`. Each photo slot switches automatically from its placeholder card to the real photo.
- **Business info & contact form endpoint:** Update `src/data/siteConfig.ts` (or set `NEXT_PUBLIC_FORM_ENDPOINT` for Formspree/Web3Forms).
