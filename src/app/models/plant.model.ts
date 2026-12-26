export type PlantCategoryId = string;

export type SunlightLevel = 'Full Sun' | 'Bright Indirect' | 'Partial Shade' | 'Low to Medium';
export type WateringLevel = 'Daily Mist / Moist' | 'Moderate (2–3x/wk)' | 'Low (Weekly)';
export type AvailabilityStatus = 'In Nursery Stock' | 'Seasonal Bloom' | 'Fresh Farm Batch' | 'Out of Stock';

export interface PlantSubcategory {
  id: string;
  name: string;
  slug: string;
}

export interface PlantVariantOption {
  label: string;
  potSize: string;
  /** Optional future commerce fields — unused while features.showPrices === false */
  sku?: string;
  priceInr?: number;
}

export interface PlantCareGuide {
  sunlight: SunlightLevel | string;
  watering: WateringLevel | string;
  soilTip: string;
  bestPlacement: string;
}

export interface PlantProduct {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  category: string;
  categoryLabel: string;
  subcategory?: string;
  subcategoryLabel?: string;
  shortDescription: string;
  nurseryNote: string;
  image: string;
  availability: AvailabilityStatus | string;
  featured: boolean;
  care: PlantCareGuide;
  variants: PlantVariantOption[];
  tags: string[];
}

export interface PlantCategorySummary {
  id: string;
  slug?: string;
  title: string;
  subtitle: string;
  countLabel: string;
  plantCount?: number;
  accentColor: 'rose' | 'emerald' | 'terracotta' | 'gold' | 'sage';
  image: string;
  subcategories: PlantSubcategory[];
}
