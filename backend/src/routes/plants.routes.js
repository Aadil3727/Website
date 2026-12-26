import { Router } from 'express';
import { ENV } from '../config.js';
import { requireAdmin } from '../middleware/auth.js';
import { createImageUploader, removeUploadedFile } from '../middleware/upload.js';
import { readDb, writeDb } from '../storage/data-store.js';
import { slugify } from '../storage/seed-data.js';

const router = Router();
const upload = createImageUploader('plants');

function parseJsonArray(raw, fallback = []) {
  if (Array.isArray(raw)) return raw;
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function parseTags(raw) {
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean);
  if (!raw) return [];
  const text = String(raw).trim();
  if (text.startsWith('[')) {
    return parseJsonArray(text).map((t) => String(t).trim()).filter(Boolean);
  }
  return text.split(',').map((t) => t.trim()).filter(Boolean);
}

router.get('/', (req, res) => {
  const { category, subcategory, search } = req.query;
  const db = readDb();

  let items = db.plants;
  if (category && category !== 'all') {
    items = items.filter((p) => p.category === category);
  }
  if (subcategory && subcategory !== 'all') {
    items = items.filter((p) => p.subcategory === subcategory);
  }
  if (search && String(search).trim()) {
    const q = String(search).trim().toLowerCase();
    items = items.filter((p) =>
      [
        p.name,
        p.botanicalName,
        p.categoryLabel,
        p.subcategoryLabel || '',
        p.shortDescription,
        ...(p.tags || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }

  return res.json({ success: true, plants: items });
});

router.get('/:id', (req, res) => {
  const db = readDb();
  const plant = db.plants.find((p) => p.id === req.params.id);
  if (!plant) {
    return res.status(404).json({ success: false, error: 'Plant not found.' });
  }
  return res.json({ success: true, plant });
});

router.post('/', requireAdmin, upload.single('image'), (req, res) => {
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const categoryId = String(body.category || '').trim();

  if (!name || !categoryId) {
    return res.status(400).json({ success: false, error: 'Plant name and category are required.' });
  }

  const db = readDb();
  const category = db.categories.find((c) => c.id === categoryId);
  if (!category) {
    return res.status(400).json({ success: false, error: 'Selected category does not exist.' });
  }

  const subId = body.subcategory ? String(body.subcategory).trim() : '';
  const subcategory = subId
    ? (category.subcategories || []).find((s) => s.id === subId)
    : undefined;

  const baseSlug = slugify(name) || `plant-${Date.now()}`;
  let id = baseSlug;
  let counter = 2;
  while (db.plants.some((p) => p.id === id)) {
    id = `${baseSlug}-${counter++}`;
  }

  const image = req.file
    ? `${ENV.publicBaseUrl}/uploads/plants/${req.file.filename}`
    : String(body.imageUrl || '').trim();

  if (!image) {
    return res.status(400).json({ success: false, error: 'Please upload a plant image or provide an image URL.' });
  }

  const variants = parseJsonArray(body.variants, [
    { label: 'Nursery Pot', potSize: '6 inch' },
  ]);

  const plant = {
    id,
    slug: id,
    name,
    botanicalName: String(body.botanicalName || '').trim() || name,
    category: category.id,
    categoryLabel: category.title,
    subcategory: subcategory?.id || undefined,
    subcategoryLabel: subcategory?.name || undefined,
    shortDescription: String(body.shortDescription || '').trim(),
    nurseryNote:
      String(body.nurseryNote || '').trim() ||
      'Visit Abad Nursery & Farm in person to handpick this plant.',
    image,
    availability: String(body.availability || 'In Nursery Stock').trim(),
    featured: body.featured === true || body.featured === 'true',
    care: {
      sunlight: String(body.sunlight || 'Bright Indirect').trim(),
      watering: String(body.watering || 'Moderate (2–3x/wk)').trim(),
      soilTip: String(body.soilTip || 'Well-draining organic potting mix.').trim(),
      bestPlacement: String(body.bestPlacement || 'Balcony, garden bed, or bright indoor corner.').trim(),
    },
    variants: variants.length > 0 ? variants : [{ label: 'Nursery Pot', potSize: '6 inch' }],
    tags: parseTags(body.tags),
    createdAt: new Date().toISOString(),
  };

  db.plants.unshift(plant);
  writeDb(db);
  return res.status(201).json({ success: true, plant });
});

router.put('/:id', requireAdmin, upload.single('image'), (req, res) => {
  const db = readDb();
  const idx = db.plants.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Plant not found.' });
  }

  const existing = db.plants[idx];
  const body = req.body || {};
  const nextCategoryId = body.category ? String(body.category).trim() : existing.category;
  const category = db.categories.find((c) => c.id === nextCategoryId);
  if (!category) {
    return res.status(400).json({ success: false, error: 'Selected category does not exist.' });
  }

  const subId = body.subcategory !== undefined ? String(body.subcategory).trim() : existing.subcategory || '';
  const subcategory = subId
    ? (category.subcategories || []).find((s) => s.id === subId)
    : undefined;

  let nextImage = existing.image;
  if (req.file) {
    removeUploadedFile(existing.image);
    nextImage = `${ENV.publicBaseUrl}/uploads/plants/${req.file.filename}`;
  } else if (body.imageUrl && String(body.imageUrl).trim()) {
    nextImage = String(body.imageUrl).trim();
  }

  const variants =
    body.variants !== undefined ? parseJsonArray(body.variants, existing.variants) : existing.variants;

  const updated = {
    ...existing,
    name: body.name ? String(body.name).trim() : existing.name,
    botanicalName: body.botanicalName !== undefined ? String(body.botanicalName).trim() : existing.botanicalName,
    category: category.id,
    categoryLabel: category.title,
    subcategory: subcategory?.id || undefined,
    subcategoryLabel: subcategory?.name || undefined,
    shortDescription:
      body.shortDescription !== undefined ? String(body.shortDescription).trim() : existing.shortDescription,
    nurseryNote: body.nurseryNote !== undefined ? String(body.nurseryNote).trim() : existing.nurseryNote,
    image: nextImage,
    availability: body.availability ? String(body.availability).trim() : existing.availability,
    featured:
      body.featured !== undefined ? body.featured === true || body.featured === 'true' : existing.featured,
    care: {
      sunlight: body.sunlight ? String(body.sunlight).trim() : existing.care.sunlight,
      watering: body.watering ? String(body.watering).trim() : existing.care.watering,
      soilTip: body.soilTip !== undefined ? String(body.soilTip).trim() : existing.care.soilTip,
      bestPlacement:
        body.bestPlacement !== undefined ? String(body.bestPlacement).trim() : existing.care.bestPlacement,
    },
    variants: variants.length > 0 ? variants : existing.variants,
    tags: body.tags !== undefined ? parseTags(body.tags) : existing.tags,
    updatedAt: new Date().toISOString(),
  };

  db.plants[idx] = updated;
  writeDb(db);
  return res.json({ success: true, plant: updated });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.plants.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Plant not found.' });
  }

  const [removed] = db.plants.splice(idx, 1);
  removeUploadedFile(removed.image);
  writeDb(db);
  return res.json({ success: true, deletedId: removed.id });
});

export default router;
