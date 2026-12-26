import { PlantCategorySummary } from '../models/plant.model';

export const PLANT_CATEGORIES: PlantCategorySummary[] = [
  {
    id: 'indoor',
    slug: 'indoor',
    title: 'Indoor Plants',
    subtitle: 'Shade-acclimated Monstera, Peace Lily, Snake Plants & lush home greens.',
    countLabel: 'Home & Office',
    accentColor: 'emerald',
    image: 'assets/plants/monstera-deliciosa.jpg',
    subcategories: [
      { id: 'air-purifying', name: 'Air Purifying', slug: 'air-purifying' },
      { id: 'low-light', name: 'Low Light', slug: 'low-light' },
      { id: 'statement-foliage', name: 'Statement Foliage', slug: 'statement-foliage' },
    ],
  },
  {
    id: 'outdoor',
    slug: 'outdoor',
    title: 'Outdoor Plants',
    subtitle: 'Velvet crimson roses, grafted fruit saplings, hibiscus & flowering climbers.',
    countLabel: 'Signature Collection',
    accentColor: 'rose',
    image: 'assets/plants/crimson-grafted-rose.jpg',
    subcategories: [
      { id: 'roses-flowers', name: 'Roses & Flowers', slug: 'roses-flowers' },
      { id: 'fruit-saplings', name: 'Fruit Saplings', slug: 'fruit-saplings' },
      { id: 'climbers-hedges', name: 'Climbers & Hedges', slug: 'climbers-hedges' },
    ],
  },
  {
    id: 'succulents-bonsai',
    slug: 'succulents-bonsai',
    title: 'Succulents & Bonsai',
    subtitle: 'Echeveria rosettes, jade charms, cacti & miniature ficus bonsai in clay pots.',
    countLabel: 'Desk & Patio',
    accentColor: 'terracotta',
    image: 'assets/plants/desert-succulent-trio.jpg',
    subcategories: [
      { id: 'succulents-cacti', name: 'Succulents & Cacti', slug: 'succulents-cacti' },
      { id: 'bonsai', name: 'Bonsai', slug: 'bonsai' },
    ],
  },
  {
    id: 'soil-care',
    slug: 'soil-care',
    title: 'Soil, Pots & Care',
    subtitle: 'In-house organic vermicompost potting blends, coco peat & breathable planters.',
    countLabel: 'Organic Care',
    accentColor: 'gold',
    image: 'assets/plants/organic-soil-sapling.jpg',
    subcategories: [
      { id: 'organic-soil', name: 'Organic Soil Mix', slug: 'organic-soil' },
      { id: 'pots-planters', name: 'Terracotta & Planters', slug: 'pots-planters' },
    ],
  },
];
