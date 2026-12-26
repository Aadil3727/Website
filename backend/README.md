# Abad Nursery & Farm — Backend API Server

Express + Node.js 20+ API powering:
- **Live Google Maps Reviews** (`GET /api/google-reviews`) via Google Places API (New)
- **Live Instagram Feed** (`GET /api/instagram`) via Instagram Graph API
- **Categories & Subcategories CRUD** (`GET/POST/PUT/DELETE /api/categories`, subcategories under `/:id/subcategories`)
- **Plants / Products CRUD + Image Uploads** (`GET/POST/PUT/DELETE /api/plants` with `multipart/form-data` image upload)
- **Gallery Photo Uploads** (`GET/POST/DELETE /api/gallery`)
- **Admin Auth** (`POST /api/auth/login`, `GET /api/auth/me`)

## Quick Start
```bash
npm install
npm run dev
```
Runs at `http://localhost:3001`.

## Configure Live Keys (`backend/.env`)
Copy `.env.example` to `.env` and fill in:
- `ADMIN_EMAIL` & `ADMIN_PASSWORD` — credentials for `/admin`
- `TOKEN_SECRET` — long random string for signing admin tokens
- `GOOGLE_PLACES_API_KEY` & `GOOGLE_PLACE_ID` — enables live Google Maps reviews
- `INSTAGRAM_ACCESS_TOKEN` — enables live `@abadnursery` Instagram posts

## Data & Uploads Storage
- Initial seed data loads automatically into `backend/data/db.json` (categories like **Indoor Plants**, **Outdoor Plants**, subcategories, plants, and gallery).
- Uploaded images save under `backend/uploads/plants/`, `backend/uploads/categories/`, and `backend/uploads/gallery/`, served at `/uploads/...`.
- To move to AWS PostgreSQL/DynamoDB + S3 later, swap `src/storage/data-store.js` and `src/middleware/upload.js`.
