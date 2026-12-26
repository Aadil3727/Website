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
4. **Real Google Business & Google Maps Reviews**: Choose either option (no fake reviews are shown):
   - **Live Auto-Sync (Recommended)**: Create a free widget at [featurable.com](https://featurable.com) linked to your Google Business Profile and paste the widget UUID into `featurableWidgetId` in `src/app/config/site.config.ts`. Also optionally paste `googleMapsUrl`, `googleReviewUrl`, and `googleMapsEmbedUrl` (from Google Maps -> Share -> Embed a map).
   - **Copy Real Google Reviews**: Paste verified reviews copied from Google Maps into `REAL_GOOGLE_REVIEWS` in `src/app/data/reviews.data.ts`.
5. **Real Instagram Showcase (`@abadnursery`)**: Choose any of 3 real options (no placeholder photos are shown):
   - **Live Auto-Sync (Recommended)**: Connect `@abadnursery` at [behold.so](https://behold.so) and paste the JSON feed URL into `beholdJsonFeedUrl` in `src/app/config/site.config.ts`.
   - **Official Post / Reel Embeds**: Paste public `@abadnursery` post or reel URLs (`https://www.instagram.com/p/.../`) into `REAL_INSTAGRAM_POST_URLS` in `src/app/data/instagram.data.ts`.
   - **Drop Real Photos**: Copy `.jpg`, `.png`, or `.webp` photos into `src/assets/instagram/` and run `npm start` or `npm run build`.

## Local Development (Frontend + Backend API + Admin Panel)
Run both servers in separate terminals:
```bash
# Terminal 1 — Backend API (http://localhost:3001)
npm run api

# Terminal 2 — Angular Frontend (http://localhost:4200)
npm start
```
- **Public Website**: `http://localhost:4200/` (fetches live categories, subcategories, plants, gallery, Google Reviews, and Instagram from the API, with static fallback if offline).
- **Admin Panel**: `http://localhost:4200/admin` (credentials configured in `backend/.env`; see [backend/README.md](backend/README.md)).

## Production Build & AWS Amplify Deployment
```bash
npm run build
```
Outputs static assets to `dist/abad-nursery/browser`.

### Deploy on AWS Amplify
1. Push this project to GitHub / GitLab / CodeCommit.
2. In **AWS Amplify Console → Create new app**, connect your repository — Amplify automatically detects `amplify.yml` (`baseDirectory: dist/abad-nursery/browser`).
3. Ensure the build image uses **Node.js 20+** (under Build settings → Live package updates if needed).
4. In **Amplify Console → Hosting → Rewrites and redirects**, add an SPA rewrite rule so direct paths work:
   - Source: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp|avif)$)([^.]+$)/>`
   - Target: `/index.html`
   - Type: `200 (Rewrite)`
5. **Optional Live Backend APIs (Google Reviews & Instagram)**: Follow [amplify-functions/README.md](amplify-functions/README.md) to deploy the two zero-dependency AWS Lambda handlers, then paste their Function URLs into `visitInfo.googleReviewsApiUrl` and `social.instagramApiUrl` in `src/app/config/site.config.ts`.

*(A `vercel.json` config is also kept if you ever deploy to Vercel.)*
