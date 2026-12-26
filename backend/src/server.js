import fs from 'node:fs';
import express from 'express';
import cors from 'cors';
import { ENV, UPLOADS_DIR } from './config.js';
import authRoutes from './routes/auth.routes.js';
import categoriesRoutes from './routes/categories.routes.js';
import plantsRoutes from './routes/plants.routes.js';
import galleryRoutes from './routes/gallery.routes.js';
import googleReviewsRoutes from './routes/google-reviews.routes.js';
import instagramRoutes from './routes/instagram.routes.js';

const app = express();
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

app.use(
  cors({
    origin: ENV.allowedOrigin === '*' ? true : ENV.allowedOrigin.split(',').map((o) => o.trim()),
    credentials: false,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

app.get('/api/health', (_req, res) => {
  return res.json({
    ok: true,
    service: 'abad-nursery-api',
    integrations: {
      googleReviewsConfigured: Boolean(ENV.googlePlacesApiKey && ENV.googlePlaceId),
      instagramConfigured: Boolean(ENV.instagramAccessToken),
      adminConfigured: Boolean(ENV.adminEmail && ENV.adminPassword && ENV.tokenSecret),
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/plants', plantsRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/google-reviews', googleReviewsRoutes);
app.use('/api/instagram', instagramRoutes);

// Global error handler (including multer upload errors)
app.use((err, _req, res, _next) => {
  const status = err?.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
  return res.status(status).json({
    success: false,
    error: err?.message || 'Unexpected server error.',
  });
});

app.listen(ENV.port, () => {
  console.log(`[abad-nursery-api] Running on http://localhost:${ENV.port}`);
  console.log(
    `[abad-nursery-api] Google Reviews API configured: ${Boolean(ENV.googlePlacesApiKey && ENV.googlePlaceId)}`
  );
  console.log(
    `[abad-nursery-api] Instagram API configured: ${Boolean(ENV.instagramAccessToken)}`
  );
});
