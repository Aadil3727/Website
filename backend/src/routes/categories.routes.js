import { Router } from 'express';
import { ENV } from '../config.js';
import { requireAdmin } from '../middleware/auth.js';
import { createImageUploader, removeUploadedFile } from '../middleware/upload.js';
import { readDb, writeDb } from '../storage/data-store.js';
import { slugify } from '../storage/seed-data.js';

const router = Router();
const upload = createImageUploader('categories');

function buildCategoryCounts(db) {
  return db.categories.map((cat) => {
    const count = db.plants.filter((p) => p.category === cat.id).length;
    return {
      ...cat,
      plantCount: count,
      countLabel: `${count} ${count === 1 ? 'Variety' : 'Varieties'}`,
    };
  });
}

router.get('/', (_req, res) => {
  const db = readDb();
  return res.json({ success: true, categories: buildCategoryCounts(db) });
});

router.post('/', requireAdmin, upload.single('image'), (req, res) => {
  const { title, subtitle, accentColor, imageUrl } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ success: false, error: 'Category title is required.' });
  }

  const db = readDb();
  const baseSlug = slugify(title);
  if (!baseSlug) {
    return res.status(400).json({ success: false, error: 'Please provide a valid category title.' });
  }

  let id = baseSlug;
  let counter = 2;
  while (db.categories.some((c) => c.id === id)) {
    id = `${baseSlug}-${counter++}`;
  }

  const uploadedUrl = req.file
    ? `${ENV.publicBaseUrl}/uploads/categories/${req.file.filename}`
    : String(imageUrl || 'assets/plants/monstera-deliciosa.jpg').trim();

  const newCategory = {
    id,
    slug: id,
    title: String(title).trim(),
    subtitle: String(subtitle || '').trim() || 'Explore freshly grown varieties at Abad Nursery.',
    accentColor: ['rose', 'emerald', 'terracotta', 'gold', 'sage'].includes(accentColor)
      ? accentColor
      : 'emerald',
    image: uploadedUrl,
    subcategories: [],
  };

  db.categories.push(newCategory);
  writeDb(db);
  return res.status(201).json({ success: true, category: newCategory });
});

router.put('/:id', requireAdmin, upload.single('image'), (req, res) => {
  const db = readDb();
  const idx = db.categories.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Category not found.' });
  }

  const current = db.categories[idx];
  const { title, subtitle, accentColor, imageUrl } = req.body || {};
  let nextImage = current.image;

  if (req.file) {
    removeUploadedFile(current.image);
    nextImage = `${ENV.publicBaseUrl}/uploads/categories/${req.file.filename}`;
  } else if (imageUrl && String(imageUrl).trim()) {
    nextImage = String(imageUrl).trim();
  }

  const updated = {
    ...current,
    title: title ? String(title).trim() : current.title,
    subtitle: subtitle !== undefined ? String(subtitle).trim() : current.subtitle,
    accentColor: ['rose', 'emerald', 'terracotta', 'gold', 'sage'].includes(accentColor)
      ? accentColor
      : current.accentColor,
    image: nextImage,
  };

  db.categories[idx] = updated;
  // Keep categoryLabel in sync for plants under this category
  db.plants = db.plants.map((p) =>
    p.category === updated.id ? { ...p, categoryLabel: updated.title } : p
  );
  writeDb(db);

  return res.json({ success: true, category: updated });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.categories.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Category not found.' });
  }

  const inUseCount = db.plants.filter((p) => p.category === req.params.id).length;
  if (inUseCount > 0) {
    return res.status(409).json({
      success: false,
      error: `Cannot delete: ${inUseCount} plant(s) currently belong to this category. Move or delete them first.`,
    });
  }

  const [removed] = db.categories.splice(idx, 1);
  removeUploadedFile(removed.image);
  writeDb(db);
  return res.json({ success: true, deletedId: removed.id });
});

router.post('/:id/subcategories', requireAdmin, (req, res) => {
  const { name } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ success: false, error: 'Subcategory name is required.' });
  }

  const db = readDb();
  const category = db.categories.find((c) => c.id === req.params.id);
  if (!category) {
    return res.status(404).json({ success: false, error: 'Parent category not found.' });
  }

  const cleanName = String(name).trim();
  const baseSlug = slugify(cleanName);
  if (!baseSlug) {
    return res.status(400).json({ success: false, error: 'Invalid subcategory name.' });
  }

  let subId = baseSlug;
  let counter = 2;
  category.subcategories = category.subcategories || [];
  while (category.subcategories.some((s) => s.id === subId)) {
    subId = `${baseSlug}-${counter++}`;
  }

  const sub = { id: subId, name: cleanName, slug: subId };
  category.subcategories.push(sub);
  writeDb(db);
  return res.status(201).json({ success: true, subcategory: sub, category });
});

router.delete('/:id/subcategories/:subId', requireAdmin, (req, res) => {
  const db = readDb();
  const category = db.categories.find((c) => c.id === req.params.id);
  if (!category) {
    return res.status(404).json({ success: false, error: 'Parent category not found.' });
  }

  const subs = category.subcategories || [];
  const subIdx = subs.findIndex((s) => s.id === req.params.subId);
  if (subIdx === -1) {
    return res.status(404).json({ success: false, error: 'Subcategory not found.' });
  }

  const [removed] = subs.splice(subIdx, 1);
  category.subcategories = subs;
  // Clear dangling subcategory references on plants
  db.plants = db.plants.map((p) =>
    p.category === category.id && p.subcategory === removed.id
      ? { ...p, subcategory: undefined, subcategoryLabel: undefined }
      : p
  );
  writeDb(db);
  return res.json({ success: true, deletedId: removed.id, category });
});

export default router;
