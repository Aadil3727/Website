import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { UPLOADS_DIR } from '../config.js';

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
]);

function safeSlug(name) {
  return path
    .basename(name, path.extname(name))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40) || 'image';
}

export function createImageUploader(folder) {
  const targetDir = path.join(UPLOADS_DIR, folder);
  fs.mkdirSync(targetDir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, targetDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
      cb(null, `${safeSlug(file.originalname)}-${unique}${ext}`);
    },
  });

  return multer({
    storage,
    limits: { fileSize: 8 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (!ALLOWED_MIME.has(file.mimetype)) {
        return cb(new Error('Only JPG, PNG, WebP, AVIF, or GIF image files are allowed.'));
      }
      cb(null, true);
    },
  });
}

export function removeUploadedFile(imageUrl) {
  if (!imageUrl || !imageUrl.includes('/uploads/')) {
    return;
  }
  const relativePath = imageUrl.split('/uploads/')[1];
  if (!relativePath || relativePath.includes('..')) {
    return;
  }
  const fullPath = path.join(UPLOADS_DIR, relativePath);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // Ignore cleanup errors for locked files
    }
  }
}
