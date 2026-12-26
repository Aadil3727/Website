import { Router } from 'express';
import { ENV } from '../config.js';
import { requireAdmin } from '../middleware/auth.js';
import { createImageUploader, removeUploadedFile } from '../middleware/upload.js';
import { readDb, writeDb } from '../storage/data-store.js';

const router = Router();
const upload = createImageUploader('gallery');

router.get('/', (_req, res) => {
  const db = readDb();
  return res.json({ success: true, photos: db.gallery });
});

router.post('/', requireAdmin, upload.single('image'), (req, res) => {
  const { title, caption, category, imageUrl } = req.body || {};
  const src = req.file
    ? `${ENV.publicBaseUrl}/uploads/gallery/${req.file.filename}`
    : String(imageUrl || '').trim();

  if (!src) {
    return res.status(400).json({ success: false, error: 'Please upload a photo file.' });
  }

  const db = readDb();
  const photo = {
    id: `gallery-${Date.now()}`,
    src,
    title: String(title || 'Nursery Moment').trim(),
    caption: String(caption || 'Captured at Abad Nursery & Farm.').trim(),
    category: String(category || 'Nursery Moments').trim(),
    createdAt: new Date().toISOString(),
  };

  db.gallery.unshift(photo);
  writeDb(db);
  return res.status(201).json({ success: true, photo });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.gallery.findIndex((g) => g.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Gallery photo not found.' });
  }

  const [removed] = db.gallery.splice(idx, 1);
  removeUploadedFile(removed.src);
  writeDb(db);
  return res.json({ success: true, deletedId: removed.id });
});

export default router;
