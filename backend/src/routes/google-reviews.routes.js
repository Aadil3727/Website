import { Router } from 'express';
import { ENV } from '../config.js';

const router = Router();
const FIELD_MASK = 'rating,userRatingCount,googleMapsUri,reviews';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

let cache = {
  expiresAt: 0,
  payload: null,
};

router.get('/', async (req, res) => {
  if (!ENV.googlePlacesApiKey || !ENV.googlePlaceId) {
    return res.json({
      success: false,
      configured: false,
      message: 'Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in backend/.env to enable live Google Maps reviews.',
      reviews: [],
    });
  }

  const bypassCache = req.query.refresh === '1';
  if (!bypassCache && cache.payload && cache.expiresAt > Date.now()) {
    return res.json({ ...cache.payload, cached: true });
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(ENV.googlePlaceId)}`;
    const response = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': ENV.googlePlacesApiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
    });

    if (!response.ok) {
      const details = await response.text();
      return res.status(response.status).json({
        success: false,
        configured: true,
        error: 'Google Places API request failed.',
        details,
      });
    }

    const place = await response.json();
    const reviews = (place.reviews || []).map((rev, idx) => ({
      id: rev.name || `google-rev-${idx + 1}`,
      author: {
        name: rev.authorAttribution?.displayName || 'Google Local Guide',
        profilePhotoUrl: rev.authorAttribution?.photoUri || undefined,
      },
      rating: rev.rating ?? 5,
      relativePublishTimeDescription: rev.relativePublishTimeDescription || 'Google Maps',
      text: rev.originalText?.text || rev.text?.text || '',
    }));

    const payload = {
      success: true,
      configured: true,
      averageRating: place.rating ?? null,
      totalReviewCount: place.userRatingCount ?? reviews.length,
      profileUrl: place.googleMapsUri || null,
      reviews,
      fetchedAt: new Date().toISOString(),
    };

    cache = { expiresAt: Date.now() + CACHE_TTL_MS, payload };
    return res.json(payload);
  } catch (err) {
    return res.status(500).json({
      success: false,
      configured: true,
      error: 'Unable to fetch Google Maps reviews.',
      details: err instanceof Error ? err.message : String(err),
    });
  }
});

export default router;
