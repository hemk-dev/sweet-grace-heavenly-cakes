# Sweet Grace Heavenly Cakes website

One-page site for Sweet Grace Heavenly Cakes (100 Essex St, Lawrence, MA).
Next.js 16 (App Router) · Tailwind CSS 4 · Motion. No backend: orders go to WhatsApp or phone.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Structure

- `src/content/site.ts` — every business fact, price, review, FAQ and photo (edit content here only)
- `src/components/Hero.tsx` — 3D hero: floating panels, scroll camera, pointer lean, reduced-motion still
- `src/components/Showcase.tsx` — 3D cake turntable (scroll + drag), flat swipe row for reduced motion
- `src/components/Sections.tsx` — menu, celebrations, story, gallery, reviews, visit, FAQ, closing, footer
- `src/app/globals.css` — brand tokens (from the logo), buttons, 3D panel lighting, reveals
- `public/images/sg/` — the bakery's own photos as WebP (see `CREDITS.md`)

## Deploy (Vercel)

1. Push to a GitHub repo and import it in Vercel (framework preset: Next.js).
2. Set `NEXT_PUBLIC_SITE_URL` to the live address (see `.env.example`).
