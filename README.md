# Gastón García — Portfolio

Bilingual (EN / ES) static portfolio built with **Astro** and crafted Vanilla CSS, ready for **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Cloudflare Pages

1. Connect this GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Configure the build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Attach your custom domain (`gaston-garcia.com`). Your existing **DreamHost MX/SPF/DKIM email records** remain completely separate from the web DNS records.

## Structure

- `src/data/content.ts` — All English (`/`) and Spanish (`/es/`) copy, project entries, and experience timeline.
- `src/styles/global.css` — Editorial design system and responsive layout.
- `src/components/PortfolioPage.astro` — Main portfolio layout.
- `public/images/` — Portrait and curated project screenshots.
