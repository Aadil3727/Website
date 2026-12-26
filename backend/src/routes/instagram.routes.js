import { Router } from 'express';
import { ENV } from '../config.js';

const router = Router();
const MEDIA_FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

let cache = {
  expiresAt: 0,
  payload: null,
};

router.get('/', async (req, res) => {
  if (!ENV.instagramAccessToken) {
    return res.json({
      success: false,
      configured: false,
      message: 'Set INSTAGRAM_ACCESS_TOKEN in backend/.env to enable live @abadnursery Instagram posts.',
      posts: [],
    });
  }

  const bypassCache = req.query.refresh === '1';
  if (!bypassCache && cache.payload && cache.expiresAt > Date.now()) {
    return res.json({ ...cache.payload, cached: true });
  }

  try {
    const url =
      `https://graph.instagram.com/me/media?fields=${MEDIA_FIELDS}` +
      `&limit=9&access_token=${encodeURIComponent(ENV.instagramAccessToken)}`;

    const response = await fetch(url);
    if (!response.ok) {
      const details = await response.text();
      return res.status(response.status).json({
        success: false,
        configured: true,
        error: 'Instagram Graph API request failed.',
        details,
      });
    }

    const data = await response.json();
    const posts = (data.data || []).map((item) => ({
      id: item.id,
      caption: item.caption || '',
      mediaType: item.media_type,
      mediaUrl: item.media_url || null,
      thumbnailUrl: item.thumbnail_url || null,
      permalink: item.permalink,
      timestamp: item.timestamp,
    }));

    const payload = {
      success: true,
      configured: true,
      username: 'abadnursery',
      posts,
      fetchedAt: new Date().toISOString(),
    };

    cache = { expiresAt: Date.now() + CACHE_TTL_MS, payload };
    return res.json(payload);
  } catch (err) {
    return res.status(500).json({
      success: false,
      configured: true,
      error: 'Unable to fetch Instagram feed.',
      details: err instanceof Error ? err.message : String(err),
    });
  }
});

export default router;
