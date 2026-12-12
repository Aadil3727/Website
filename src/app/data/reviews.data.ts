import { GoogleReview } from '../models/review.model';

/**
 * Sample Google Reviews layout matching Google Business Profile cards.
 * Replace these sample entries with your real customer reviews from Google Maps
 * whenever ready — no backend required.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    reviewerName: 'Imran Patel',
    initials: 'IP',
    rating: 5,
    relativeTime: '2 weeks ago',
    plantBought: 'Heritage Red Roses & Soil Mix',
    comment:
      'Healthy plants with strong roots, not rushed greenhouse stock. Bought six grafted rose bushes and custom vermicompost mix — all blooming beautifully on our terrace.',
    avatarTone: 'rose',
  },
  {
    id: 'rev-2',
    reviewerName: 'Neha Deshmukh',
    initials: 'ND',
    rating: 5,
    relativeTime: '1 month ago',
    plantBought: 'Monstera & Peace Lily',
    comment:
      'Loved walking through the shade house and choosing the exact pots in person. They guided me on indoor sunlight and watering so clearly that even my first Peace Lily is thriving.',
    avatarTone: 'emerald',
  },
  {
    id: 'rev-3',
    reviewerName: 'Rajesh Kulkarni',
    initials: 'RK',
    rating: 5,
    relativeTime: '1 month ago',
    plantBought: 'Grafted Mango & Lemon Saplings',
    comment:
      'Genuine farm-grown saplings! I picked up grafted mango and kagzi lemon plants from Abad Nursery & Farm for our farmhouse plot. Honest advice and very fair pricing.',
    avatarTone: 'gold',
  },
  {
    id: 'rev-4',
    reviewerName: 'Fatima Shaikh',
    initials: 'FS',
    rating: 5,
    relativeTime: '3 months ago',
    plantBought: 'Succulents & Terracotta Pots',
    comment:
      'Such a peaceful nursery visit. They helped repot my jade and echeveria into terracotta pots right at the counter. Easily our go-to weekend plant spot.',
    avatarTone: 'terracotta',
  },
];
