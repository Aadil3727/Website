import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const DB_FILE = path.join(DATA_DIR, 'db.json');
export const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');

export const ENV = {
  port: Number(process.env.PORT || 3001),
  allowedOrigin: process.env.ALLOWED_ORIGIN || 'http://localhost:4200',
  publicBaseUrl: (process.env.PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 3001}`).replace(/\/+$/, ''),
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || '',
  tokenSecret: process.env.TOKEN_SECRET || '',
  googlePlacesApiKey: (process.env.GOOGLE_PLACES_API_KEY || '').trim(),
  googlePlaceId: (process.env.GOOGLE_PLACE_ID || '').trim(),
  instagramAccessToken: (process.env.INSTAGRAM_ACCESS_TOKEN || '').trim(),
};
