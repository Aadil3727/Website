import { CommerceMode } from '../models/commerce-ready.model';

export interface SiteFeaturesConfig {
  /**
   * Currently 'view-only' for offline nursery browsing.
   * Switch to 'cart-enabled' in the future when launching online orders.
   */
  commerceMode: CommerceMode;
  enableCart: boolean;
  showPrices: boolean;
}

export interface SiteConfig {
  /** Base URL for the backend API (Express / AWS). Defaults to local backend during dev. */
  apiBaseUrl: string;
  brandName: string;
  farmBannerName: string;
  shortTagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  logo: {
    lightSurfaceSrc: string;
    darkSurfaceSrc: string;
    alt: string;
  };
  social: {
    instagramHandle: string;
    instagramUrl: string;
    /**
     * Optional AWS Amplify / Lambda Function URL (see amplify-functions/instagram-feed)
     * that returns { posts: [...] } securely from the Instagram Graph API.
     */
    instagramApiUrl: string;
    /**
     * Optional public read-only JSON feed URL from Behold.so (https://behold.so)
     * to automatically sync live @abadnursery posts without managing your own backend.
     * Example: 'https://feeds.behold.so/XXXXXXXXXXXXXX'
     */
    beholdJsonFeedUrl: string;
    facebookHandle: string;
    facebookUrl: string;
  };
  visitInfo: {
    hoursLabel: string;
    daysOpen: string;
    /**
     * Fill in your real nursery location, phone, WhatsApp, and Google links before publishing.
     * Any blank optional links fall back cleanly to Instagram/Facebook messaging.
     */
    locationTitle: string;
    locationAddress: string;
    directionsNote: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    googleMapsUrl: string;
    /**
     * Optional Google Maps Embed URL (from Google Maps -> Share -> Embed a map -> src="...")
     * When set, displays your live interactive Google Maps card in the Visit Us section.
     */
    googleMapsEmbedUrl: string;
    googleReviewUrl: string;
    /**
     * Optional AWS Amplify / Lambda Function URL (see amplify-functions/google-reviews)
     * that returns real Google Maps reviews securely from Google Places API (New).
     */
    googleReviewsApiUrl: string;
    /**
     * Optional free Featurable Widget UUID (https://featurable.com) connected to your Google Business Profile
     * to automatically display your real Google Maps reviews and star score without a backend.
     */
    featurableWidgetId: string;
    googleRatingScore: string;
    googleTotalReviewsLabel: string;
    googleRatingLabel: string;
  };
  features: SiteFeaturesConfig;
}

export const SITE_CONFIG: SiteConfig = {
  apiBaseUrl: 'http://localhost:3001/api',
  brandName: 'Abad Nursery',
  farmBannerName: 'Abad Nursery & Farm',
  shortTagline: 'Fresh Farm-Grown Plants, Roses & Garden Care',
  heroEyebrow: 'Abad Nursery • Cultivated Offline With Care',
  heroHeadline: 'Abad Nursery & Farm',
  heroSubheadline:
    'Explore farm-fresh roses, lush indoor air-purifiers, grafted fruit saplings, and handcrafted pots. Browse our seasonal showcase online and visit our nursery in person to handpick your plants.',
  logo: {
    lightSurfaceSrc: 'assets/logo/abad-logo-clean.jpg',
    darkSurfaceSrc: 'assets/logo/abad-logo-original.jpg',
    alt: 'Abad Nursery red rose emblem logo',
  },
  social: {
    instagramHandle: 'abadnursery',
    instagramUrl: 'https://www.instagram.com/abadnursery/',
    instagramApiUrl: '', // Paste your AWS Lambda Function URL from amplify-functions/instagram-feed
    beholdJsonFeedUrl: '', // Paste your Behold.so JSON feed URL here for automatic live Instagram posts
    facebookHandle: 'abadnursery',
    facebookUrl: 'https://www.facebook.com/abadnursery/',
  },
  visitInfo: {
    hoursLabel: '7:00 AM – 7:00 PM',
    daysOpen: 'Open All 7 Days',
    locationTitle: 'Abad Nursery & Farm',
    locationAddress: 'Main Farm & Plant Showcase Nursery (Add exact street / landmark in site.config.ts)',
    directionsNote:
      'Walk through our open shade houses, inspect soil health firsthand, and take home freshly potted plants.',
    phoneDisplay: '', // e.g. '+91 98XXX XXXXX'
    whatsappNumber: '', // e.g. '9198XXXXXXXX' (digits only, with country code)
    email: '', // e.g. 'hello@abadnursery.com'
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Abad+Nursery+%26+Farm', // Replace with your exact Google Maps share link anytime
    googleMapsEmbedUrl: '', // Paste your Google Maps "Embed a map" iframe src URL here
    googleReviewUrl: '', // Paste your Google Business "Write a Review" link here
    googleReviewsApiUrl: '', // Paste your AWS Lambda Function URL from amplify-functions/google-reviews
    featurableWidgetId: '', // Paste your Featurable.com widget UUID for live auto-synced Google reviews
    googleRatingScore: '', // Optional manual score (e.g. '4.6') or auto-populated by featurableWidgetId
    googleTotalReviewsLabel: '', // Optional count label (e.g. '120+ Google Maps Reviews')
    googleRatingLabel: 'Verified Google Business & Maps Reviews',
  },
  features: {
    commerceMode: 'view-only',
    enableCart: false,
    showPrices: false,
  },
};
