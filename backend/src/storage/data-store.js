import fs from 'node:fs';
import { DATA_DIR, DB_FILE } from '../config.js';
import { INITIAL_SEED_DATA } from './seed-data.js';

function ensureDbFile() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_SEED_DATA, null, 2), 'utf8');
  }
}

export function readDb() {
  ensureDbFile();
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  return JSON.parse(raw);
}

export function writeDb(nextState) {
  ensureDbFile();
  const tempPath = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(nextState, null, 2), 'utf8');
  fs.renameSync(tempPath, DB_FILE);
}
