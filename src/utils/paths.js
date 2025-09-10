import path from 'path';
import fs from 'fs';

export function getBaseDir() {
  const raw = process.env.STORAGE_DIR || './storage';
  const base = path.resolve(raw);
  return base;
}

export function resolveSafe(relativePath) {
  if (!relativePath || typeof relativePath !== 'string') {
    throw new Error('Path is required');
  }
  // remove leading slashes to enforce relative
  const rel = relativePath.replace(/^\/+/, '');
  const target = path.resolve(getBaseDir(), rel);
  const base = getBaseDir();

  // Ensure inside base dir
  if (!target.startsWith(base + path.sep) && target !== base) {
    throw new Error('Path escapes base directory');
  }
  return target;
}

export function ensureParentDir(targetPath) {
  const dir = path.dirname(targetPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}
