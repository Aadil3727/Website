export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const INITIAL_SEED_DATA = {
  categories: [
    {
      id: 'indoor',
      slug: 'indoor',
      title: 'Indoor Plants',
      subtitle: 'Shade-acclimated Monstera, Peace Lily, Snake Plants & lush home greens.',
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
      accentColor: 'gold',
      image: 'assets/plants/organic-soil-sapling.jpg',
      subcategories: [
        { id: 'organic-soil', name: 'Organic Soil Mix', slug: 'organic-soil' },
        { id: 'pots-planters', name: 'Terracotta & Planters', slug: 'pots-planters' },
      ],
    },
  ],
  plants: [
    {
      id: 'crimson-heritage-rose',
      slug: 'crimson-heritage-rose',
      name: 'Abad Heritage Red Rose',
      botanicalName: 'Rosa × hybrida',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      subcategory: 'roses-flowers',
      subcategoryLabel: 'Roses & Flowers',
      shortDescription:
        'Deep velvety crimson blooms with rich classic fragrance, grafted onto hardy rootstock for year-round flowering.',
      nurseryNote:
        'Our signature bloom inspired the Abad Nursery rose emblem — ask at the farm counter for freshly budded bushes.',
      image: 'assets/plants/crimson-grafted-rose.jpg',
      availability: 'Seasonal Bloom',
      featured: true,
      care: {
        sunlight: 'Full Sun',
        watering: 'Moderate (2–3x/wk)',
        soilTip: 'Loamy rose mix enriched with vermicompost & bone meal.',
        bestPlacement: 'Sunny terrace, open garden bed, or bright balcony',
      },
      variants: [
        { label: 'Nursery Grow Bag', potSize: '8 inch', sku: 'AB-ROS-08' },
        { label: 'Terracotta Pot Ready', potSize: '12 inch', sku: 'AB-ROS-12' },
      ],
      tags: ['Signature Bloom', 'Fragrant', 'Outdoor Sun'],
    },
    {
      id: 'monstera-deliciosa',
      slug: 'monstera-deliciosa',
      name: 'Monstera Deliciosa',
      botanicalName: 'Monstera deliciosa',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      subcategory: 'statement-foliage',
      subcategoryLabel: 'Statement Foliage',
      shortDescription:
        'Lush split-leaf tropical centerpiece grown slowly under filtered shade netting for deep glossy foliage.',
      nurseryNote:
        'Multiple leaf sizes available in-person so you can pick the exact plant shape for your living room.',
      image: 'assets/plants/monstera-deliciosa.jpg',
      availability: 'In Nursery Stock',
      featured: true,
      care: {
        sunlight: 'Bright Indirect',
        watering: 'Moderate (2–3x/wk)',
        soilTip: 'Chunky aroid blend with coco chips, perlite & leaf mold.',
        bestPlacement: 'Bright living room corner away from harsh noon glare',
      },
      variants: [
        { label: 'Tabletop Starter', potSize: '6 inch', sku: 'AB-MON-06' },
        { label: 'Floor Statement', potSize: '10 inch', sku: 'AB-MON-10' },
      ],
      tags: ['Statement Foliage', 'Shade Grown', 'Indoor'],
    },
    {
      id: 'peace-lily-blooming',
      slug: 'peace-lily-blooming',
      name: 'Peace Lily (Spathiphyllum)',
      botanicalName: 'Spathiphyllum wallisii',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      subcategory: 'air-purifying',
      subcategoryLabel: 'Air Purifying',
      shortDescription:
        'Graceful white spathe flowers rising above dark emerald leaves — thrives even in low-light rooms.',
      nurseryNote:
        'Popular gifting plant at our offline counter; ceramic and clay pots can be paired directly at visit.',
      image: 'assets/plants/peace-lily.jpg',
      availability: 'In Nursery Stock',
      featured: true,
      care: {
        sunlight: 'Low to Medium',
        watering: 'Moderate (2–3x/wk)',
        soilTip: 'Moist, well-aerated peat & compost potting mix.',
        bestPlacement: 'Bedroom side table, study desk, or shaded veranda',
      },
      variants: [
        { label: 'Nursery Pot', potSize: '6 inch', sku: 'AB-PCL-06' },
        { label: 'Matte Ceramic Combo', potSize: '8 inch', sku: 'AB-PCL-08' },
      ],
      tags: ['Low Light', 'Air Purifying', 'Gifting Favorite'],
    },
    {
      id: 'grafted-fruit-saplings',
      slug: 'grafted-fruit-saplings',
      name: 'Grafted Mango & Lemon Saplings',
      botanicalName: 'Mangifera indica / Citrus × limon',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      subcategory: 'fruit-saplings',
      subcategoryLabel: 'Fruit Saplings',
      shortDescription:
        'Healthy field-hardened grafted saplings raised at Abad Nursery & Farm for home orchards and large terrace drums.',
      nurseryNote:
        'Walk the farm rows to inspect graft unions and choose fruiting-age saplings firsthand.',
      image: 'assets/plants/grafted-mango-citrus.jpg',
      availability: 'Fresh Farm Batch',
      featured: true,
      care: {
        sunlight: 'Full Sun',
        watering: 'Moderate (2–3x/wk)',
        soilTip: 'Deep fertile farm soil mixed with aged cow dung manure.',
        bestPlacement: 'Open farm plot, backyard lawn, or 18-inch rooftop drum',
      },
      variants: [
        { label: '1.5-Year Grafted Bag', potSize: '10 inch Bag', sku: 'AB-FRT-10' },
        { label: 'Mature Fruiting Stock', potSize: '14 inch Bag', sku: 'AB-FRT-14' },
      ],
      tags: ['Grafted Stock', 'Early Fruiting', 'Farm Plot'],
    },
    {
      id: 'variegated-snake-plant',
      slug: 'variegated-snake-plant',
      name: 'Variegated Snake Plant',
      botanicalName: 'Dracaena trifasciata Laurentii',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      subcategory: 'low-light',
      subcategoryLabel: 'Low Light',
      shortDescription:
        'Architectural gold-edged upright blades — practically indestructible and ideal for busy households.',
      nurseryNote:
        'Available in woven basket planters, ceramic cylinders, or starter nursery pots.',
      image: 'assets/plants/variegated-snake-plant.jpg',
      availability: 'In Nursery Stock',
      featured: false,
      care: {
        sunlight: 'Low to Medium',
        watering: 'Low (Weekly)',
        soilTip: 'Fast-draining sandy cactus/succulent soil.',
        bestPlacement: 'Entryways, bedrooms, and office corners',
      },
      variants: [
        { label: 'Desk Size', potSize: '5 inch', sku: 'AB-SNK-05' },
        { label: 'Tall Basket Specimen', potSize: '9 inch', sku: 'AB-SNK-09' },
      ],
      tags: ['Beginner Friendly', 'Night Oxygen', 'Low Water'],
    },
    {
      id: 'tropical-hibiscus-shrub',
      slug: 'tropical-hibiscus-shrub',
      name: 'Coral & Crimson Hibiscus',
      botanicalName: 'Hibiscus rosa-sinensis',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      subcategory: 'roses-flowers',
      subcategoryLabel: 'Roses & Flowers',
      shortDescription:
        'Large tropical trumpet blooms in coral, peach, and classic red with glossy dark green foliage.',
      nurseryNote: 'Bud-loaded pots refreshed weekly from our flowering polyhouse.',
      image: 'assets/plants/tropical-hibiscus.jpg',
      availability: 'Seasonal Bloom',
      featured: false,
      care: {
        sunlight: 'Full Sun',
        watering: 'Daily Mist / Moist',
        soilTip: 'Slightly acidic organic compost with good drainage.',
        bestPlacement: 'Sunny courtyard, gate border, or terrace garden',
      },
      variants: [
        { label: 'Blooming Bush', potSize: '8 inch', sku: 'AB-HIB-08' },
        { label: 'Clay Pot Display', potSize: '10 inch', sku: 'AB-HIB-10' },
      ],
      tags: ['Pollinator Magnet', 'Daily Blooms', 'Full Sun'],
    },
    {
      id: 'succulent-bonsai-bench',
      slug: 'succulent-bonsai-bench',
      name: 'Echeveria, Jade & Ficus Bonsai',
      botanicalName: 'Echeveria / Crassula / Ficus microcarpa',
      category: 'succulents-bonsai',
      categoryLabel: 'Succulents & Bonsai',
      subcategory: 'bonsai',
      subcategoryLabel: 'Bonsai',
      shortDescription:
        'Hand-selected pastel rosette succulents, lucky jade plants, and sculpted ficus bonsai in breathable terracotta.',
      nurseryNote:
        'Visit our succulent bench to mix and match mini clay pots for personalized gift sets.',
      image: 'assets/plants/desert-succulent-trio.jpg',
      availability: 'In Nursery Stock',
      featured: true,
      care: {
        sunlight: 'Bright Indirect',
        watering: 'Low (Weekly)',
        soilTip: 'Gritty pumice, sand & coarse compost mix.',
        bestPlacement: 'Sunny windowsill, balcony ledge, or patio table',
      },
      variants: [
        { label: 'Mini Terracotta', potSize: '4 inch', sku: 'AB-SUC-04' },
        { label: 'Bonsai Dish', potSize: '8 inch', sku: 'AB-BON-08' },
      ],
      tags: ['Minimal Water', 'Terracotta', 'Gift Ready'],
    },
    {
      id: 'bougainvillea-arch-climber',
      slug: 'bougainvillea-arch-climber',
      name: 'Magenta Bougainvillea & Jasmine',
      botanicalName: 'Bougainvillea glabra',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      subcategory: 'climbers-hedges',
      subcategoryLabel: 'Climbers & Hedges',
      shortDescription:
        'Drought-hardy vibrant flowering climbers trained for garden arches, boundary walls, and sunny pergolas.',
      nurseryNote:
        'Available both as compact tabletop bush varieties and tall arch-ready climbers.',
      image: 'assets/plants/royal-bougainvillea.jpg',
      availability: 'Fresh Farm Batch',
      featured: false,
      care: {
        sunlight: 'Full Sun',
        watering: 'Low (Weekly)',
        soilTip: 'Light sandy garden soil — flowers heaviest when slightly dry.',
        bestPlacement: 'Outdoor gates, pergola pillars & sunny walls',
      },
      variants: [
        { label: 'Bush Form', potSize: '8 inch', sku: 'AB-BGN-08' },
        { label: 'Trellis Climber', potSize: '12 inch', sku: 'AB-BGN-12' },
      ],
      tags: ['Heat Hardy', 'Vibrant Color', 'Climber'],
    },
    {
      id: 'organic-potting-soil-mix',
      slug: 'organic-potting-soil-mix',
      name: 'Abad Organic Potting Mix & Repotting',
      botanicalName: 'Vermicompost + Coco Peat + Neem Cake',
      category: 'soil-care',
      categoryLabel: 'Soil, Pots & Care',
      subcategory: 'organic-soil',
      subcategoryLabel: 'Organic Soil Mix',
      shortDescription:
        'Our custom nursery soil blend crafted in-house for strong root aeration, balanced moisture, and pest protection.',
      nurseryNote:
        'Bring your favorite pots when visiting Abad Nursery — we help repot and prune your plants right at the bench.',
      image: 'assets/plants/organic-soil-sapling.jpg',
      availability: 'In Nursery Stock',
      featured: false,
      care: {
        sunlight: 'Partial Shade',
        watering: 'Moderate (2–3x/wk)',
        soilTip: 'Ready-to-use balanced blend for indoor & outdoor pots.',
        bestPlacement: 'Base mix for repotting houseplants, roses & saplings',
      },
      variants: [
        { label: '5 kg Carry Bag', potSize: '5 kg', sku: 'AB-SOL-05' },
        { label: '20 kg Farm Sack', potSize: '20 kg', sku: 'AB-SOL-20' },
      ],
      tags: ['100% Organic', 'Rich Compost', 'Offline Repotting'],
    },
  ],
  gallery: [
    {
      id: 'gallery-1',
      src: 'assets/gallery/flowering-bougainvillea-pathway.jpg',
      title: 'Flowering Bougainvillea Pathway',
      caption: 'Freshly grown and nurtured at Abad Nursery & Farm.',
      category: 'Outdoor Plants',
    },
    {
      id: 'gallery-2',
      src: 'assets/gallery/fruit-saplings-farm.jpg',
      title: 'Fruit Saplings Farm',
      caption: 'Grafted mango, citrus, and guava saplings grown on open beds.',
      category: 'Farm Saplings',
    },
    {
      id: 'gallery-3',
      src: 'assets/gallery/indoor-foliage-greenhouse.jpg',
      title: 'Indoor Foliage Greenhouse',
      caption: 'Shade-net grown indoor plants ready for homes and offices.',
      category: 'Indoor Plants',
    },
    {
      id: 'gallery-4',
      src: 'assets/gallery/organic-potting-soil-care.jpg',
      title: 'Organic Potting Soil Care',
      caption: 'In-house vermicompost and coco-peat soil blending.',
      category: 'Soil & Care',
    },
    {
      id: 'gallery-5',
      src: 'assets/gallery/red-roses-collection.jpg',
      title: 'Red Roses Collection',
      caption: 'Velvety heritage roses blooming under morning sun.',
      category: 'Flowers & Roses',
    },
    {
      id: 'gallery-6',
      src: 'assets/gallery/terracotta-succulent-corner.jpg',
      title: 'Terracotta Succulent Corner',
      caption: 'Curated succulents, jade plants, and ficus bonsai bench.',
      category: 'Pots & Succulents',
    },
  ],
};
