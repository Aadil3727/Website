# Abad Nursery & Farm — Showcase Website (Angular 19)

A modular, single-page, mobile-responsive **Angular 19** showcase website for **Abad Nursery** / **Abad Nursery & Farm**, built as a pure static frontend ready for **Vercel** deployment.

## Key Features
- **View-Only Offline Showcase**: Designed for in-person plant shopping with no cart, checkout, or admin panel.
- **Future E-Commerce Ready**: Structured `PlantProduct` variants, `SITE_CONFIG.features`, and `CommerceAdapterService` make adding a cart or online order flow later effortless without rewriting components.
- **Drop-In Gallery Folder**: Paste any `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` photos into `src/assets/gallery/`. The `scripts/sync-gallery.mjs` pre-build script automatically discovers every image during `npm start` and `npm run build` (including on Vercel).
- **Modular Component Files**: Every section lives in its own `.ts`, `.html`, and `.scss` files under `src/app/components/`.
- **Social & Reviews**: Linked to `@abadnursery` on Instagram and Facebook, plus a dedicated Google Reviews showcase section.

## Quick Customization
1. **Business Details, Hours, Phone, WhatsApp & Google Links**: Edit `src/app/config/site.config.ts`
2. **Gallery Photos**: Paste or replace images inside `src/assets/gallery/` (no TypeScript edits needed!)
3. **Plant Catalog**: Edit `src/app/data/plants.data.ts`
4. **Google Reviews**: Replace sample reviews in `src/app/data/reviews.data.ts` with your real customer reviews
5. **Instagram Showcase**: Update photos in `src/assets/instagram/` and captions in `src/app/data/instagram.data.ts`

## Local Development
```bash
npm install
npm start
```

## Production Build & Vercel Deployment
```bash
npm run build
```
Outputs static assets to `dist/abad-nursery/browser` (preconfigured in `vercel.json`).
