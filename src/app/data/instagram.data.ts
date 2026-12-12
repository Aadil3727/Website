import { InstagramPost } from '../models/instagram.model';
import { SITE_CONFIG } from '../config/site.config';

const IG_BASE = SITE_CONFIG.social.instagramUrl;

/**
 * Curated @abadnursery Instagram showcase feed.
 * Update images in src/assets/instagram/ and edit captions below anytime.
 */
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: 'assets/instagram/insta-rose-harvest.jpg',
    caption: 'Morning dew on fresh crimson roses & golden marigolds — open today from 7 AM at Abad Nursery & Farm.',
    tag: 'Morning Harvest',
    likesLabel: '248 likes',
    postedLabel: '2d ago',
    permalink: IG_BASE,
  },
  {
    id: 'ig-2',
    image: 'assets/instagram/insta-monstera-corner.jpg',
    caption: 'Fresh Monstera & golden pothos hanging baskets waiting inside the sunlit shade house.',
    tag: 'Indoor Shade House',
    likesLabel: '312 likes',
    postedLabel: '5d ago',
    permalink: IG_BASE,
  },
  {
    id: 'ig-3',
    image: 'assets/instagram/insta-hibiscus.jpg',
    caption: 'Coral and ruby hibiscus buds opening right on schedule. Stop by to pick your favorite color in person!',
    tag: 'Flowering Batch',
    likesLabel: '194 likes',
    postedLabel: '1w ago',
    permalink: IG_BASE,
  },
  {
    id: 'ig-4',
    image: 'assets/instagram/insta-peace-lily.jpg',
    caption: 'Low-light favorite: crisp white Peace Lilies paired with breathable ceramic planters.',
    tag: 'Living Room Picks',
    likesLabel: '276 likes',
    postedLabel: '2w ago',
    permalink: IG_BASE,
  },
  {
    id: 'ig-5',
    image: 'assets/instagram/insta-garden-arch.jpg',
    caption: 'Walking under the bougainvillea & jasmine arch at Abad Nursery & Farm.',
    tag: 'Farm Walk',
    likesLabel: '389 likes',
    postedLabel: '3w ago',
    permalink: IG_BASE,
  },
  {
    id: 'ig-6',
    image: 'assets/instagram/insta-succulent-bench.jpg',
    caption: 'Fresh terracotta pots, jade charms, echeveria rosettes & miniature ficus bonsai back on the bench.',
    tag: 'Succulent Bench',
    likesLabel: '221 likes',
    postedLabel: '1mo ago',
    permalink: IG_BASE,
  },
];
