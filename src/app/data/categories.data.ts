import { PlantCategorySummary } from '../models/plant.model';

export const PLANT_CATEGORIES: PlantCategorySummary[] = [
  {
    id: 'roses-flowers',
    title: 'Roses & Flowering Blooms',
    subtitle: 'Velvet crimson roses, fragrant jasmine, hibiscus & bougainvillea grown for sunny balconies.',
    countLabel: 'Signature Collection',
    accentColor: 'rose',
    image: 'assets/plants/crimson-grafted-rose.jpg',
  },
  {
    id: 'indoor-greens',
    title: 'Indoor & Air-Purifying',
    subtitle: 'Monstera, Peace Lily, Fiddle Leaf Fig & Snake Plants acclimated under natural shade nets.',
    countLabel: 'Home & Office',
    accentColor: 'emerald',
    image: 'assets/plants/monstera-deliciosa.jpg',
  },
  {
    id: 'fruit-saplings',
    title: 'Farm Fruit Saplings',
    subtitle: 'True-to-type grafted mango, kagzi lemon, guava & chikoo saplings nurtured on open beds.',
    countLabel: 'Farm Grown',
    accentColor: 'gold',
    image: 'assets/plants/grafted-mango-citrus.jpg',
  },
  {
    id: 'succulents-bonsai',
    title: 'Succulents, Bonsai & Pots',
    subtitle: 'Echeveria rosettes, jade charms, miniature ficus bonsai & breathable clay terracotta pots.',
    countLabel: 'Desk & Patio',
    accentColor: 'terracotta',
    image: 'assets/plants/desert-succulent-trio.jpg',
  },
];
