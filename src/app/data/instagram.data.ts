import { InstagramEmbedItem } from '../models/instagram.model';

/**
 * Paste public @abadnursery post or reel URLs here to embed them directly from Instagram
 * without needing a backend or API token.
 *
 * Supported formats:
 * - 'https://www.instagram.com/p/ABC123xyz/'
 * - 'https://www.instagram.com/reel/XYZ789abc/'
 */
export const REAL_INSTAGRAM_POST_URLS: string[] = [];

export function parseInstagramEmbedItems(urls: string[]): InstagramEmbedItem[] {
  return urls
    .map((rawUrl, index) => {
      const cleaned = rawUrl.trim().split('?')[0].replace(/\/+$/, '');
      const match = cleaned.match(/instagram\.com\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/i);
      if (!match) {
        return null;
      }
      return {
        id: `ig-embed-${index + 1}`,
        permalink: `${cleaned}/`,
        shortcode: match[1],
      };
    })
    .filter((item): item is InstagramEmbedItem => item !== null);
}
