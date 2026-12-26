# Real Instagram Photos (`@abadnursery`)

You have **three** ways to show your real Instagram photos on a frontend-only Vercel site:

1. **Automatic Live Sync (Recommended)**: Create a free read-only JSON feed at [behold.so](https://behold.so) connected to `@abadnursery`, then paste your feed URL (`https://feeds.behold.so/...`) into `beholdJsonFeedUrl` inside `src/app/config/site.config.ts`. Every new post on Instagram appears on your website automatically.
2. **Official Post / Reel Embeds**: Copy 3–6 public post or reel URLs from `@abadnursery` (e.g. `https://www.instagram.com/p/XXXXX/`) into `REAL_INSTAGRAM_POST_URLS` in `src/app/data/instagram.data.ts`.
3. **Drop Real Photos Here**: Paste `.jpg`, `.png`, or `.webp` photos directly into this folder (`src/assets/instagram/`) and run `npm start` or `npm run build`.
