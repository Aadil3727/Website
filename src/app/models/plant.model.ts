export type PlantCategoryId =
  | 'all'
  | 'roses-flowers'
  | 'indoor-greens'
  | 'fruit-saplings'
  | 'succulents-bonsai'
  | 'soil-care';

export type SunlightLevel = 'Full Sun' | 'Bright Indirect' | 'Partial Shade' | 'Low to Medium';
export type WateringLevel = 'Daily Mist / Moist' | 'Moderate (2–3x/wk)' | 'Low (Weekly)';
export type AvailabilityStatus = 'In Nursery Stock' | 'Seasonal Bloom' | 'Fresh Farm Batch';

export interface PlantVariantOption {
  label: string;
  potSize: string;
  /** Optional future commerce fields — unused while features.showPrices === false */
  sku?: string;
  priceInr?: number;
}

export interface PlantCareGuide {
  sunlight: SunlightLevel;
  watering: WateringLevel;
  soilTip: string;
  bestPlacement: string;
}

export interface PlantProduct {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  category: Exclude<PlantCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  nurseryNote: string;
  image: string;
  availability: AvailabilityStatus;
  featured: boolean;
  care: PlantCareGuide;
  variants: PlantVariantOption[];
  tags: string[];
}

export interface PlantCategorySummary {
  id: Exclude<PlantCategoryId, 'all'>;
  title: string;
  subtitle: string;
  countLabel: string;
  accentColor: 'rose' | 'emerald' | 'terracotta' | 'gold' | 'sage';
  image: string;
}
