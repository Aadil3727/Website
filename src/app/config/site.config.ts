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
    googleReviewUrl: string;
    googleRatingScore: string;
    googleRatingLabel: string;
  };
  features: SiteFeaturesConfig;
}

export const SITE_CONFIG: SiteConfig = {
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
    googleMapsUrl: '', // Paste your Google Maps share link here
    googleReviewUrl: '', // Paste your Google Business "Write a Review" link here
    googleRatingScore: '4.9',
    googleRatingLabel: 'Trusted by Local Gardeners & Plant Lovers',
  },
  features: {
    commerceMode: 'view-only',
    enableCart: false,
    showPrices: false,
  },
};
