# AWS Lambda Backend Handlers for Abad Nursery & Farm

These two zero-dependency **Node.js 20+** AWS Lambda handlers securely proxy your private API keys so they are never exposed in your Angular frontend.

## 1. Google Maps Reviews (`google-reviews/index.mjs`)
1. In **AWS Console → Lambda → Create function** (`Node.js 20.x` or `22.x`).
2. Upload/paste `google-reviews/index.mjs` (set handler to `index.handler`).
3. Under **Configuration → Environment variables**, add:
   - `GOOGLE_PLACES_API_KEY` — your Google Cloud API key with **Places API (New)** enabled
   - `GOOGLE_PLACE_ID` — your Abad Nursery Google Maps Place ID
   - `ALLOWED_ORIGIN` — your live Amplify domain (e.g. `https://main.xxxxxx.amplifyapp.com`)
4. Under **Configuration → Function URL**, enable a Function URL (`Auth type: NONE`).
5. Paste that HTTPS URL into `visitInfo.googleReviewsApiUrl` inside `src/app/config/site.config.ts`.

> Note: Google Places API (New) returns up to **5 reviews** per request (`rating`, `userRatingCount`, `googleMapsUri`, `reviews`).

## 2. Instagram Feed (`instagram-feed/index.mjs`)
1. In **AWS Console → Lambda → Create function** (`Node.js 20.x` or `22.x`).
2. Upload/paste `instagram-feed/index.mjs` (set handler to `index.handler`).
3. Under **Configuration → Environment variables**, add:
   - `INSTAGRAM_ACCESS_TOKEN` — your long-lived Instagram Graph API access token
   - `ALLOWED_ORIGIN` — your live Amplify domain
4. Enable a **Function URL** (`Auth type: NONE`).
5. Paste that HTTPS URL into `social.instagramApiUrl` inside `src/app/config/site.config.ts`.
