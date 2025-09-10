import fs from 'fs';
import path from 'path';
import mime from 'mime-types';
import { resolveSafe, ensureParentDir } from '../utils/paths.js';

export async function createFile(req, res) {
  try {
    const { path: p, content } = req.body || {};
    const target = resolveSafe(p);
    ensureParentDir(target);
    fs.writeFileSync(target, content ? Buffer.from(content, 'utf8') : Buffer.alloc(0));
    return res.status(201).json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function readFile(req, res) {
  try {
    const p = req.query.path;
    const download = req.query.download === 'true';
    const target = resolveSafe(p);
    const stat = fs.statSync(target);
    if (!stat.isFile()) throw new Error('Not a file');

    if (download) {
      return res.download(target);
    } else {
      const type = mime.lookup(target) || 'application/octet-stream';
      res.setHeader('Content-Type', type);
      const stream = fs.createReadStream(target);
      stream.pipe(res);
    }
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function updateFile(req, res) {
  try {
    const { path: p, content } = req.body || {};
    const target = resolveSafe(p);
    if (!fs.existsSync(target)) return res.status(404).json({ error: 'File not found' });
    fs.writeFileSync(target, Buffer.from(content ?? '', 'utf8'));
    return res.json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function renameFile(req, res) {
  try {
    const { from, to } = req.body || {};
    const src = resolveSafe(from);
    const dst = resolveSafe(to);
    if (!fs.existsSync(src)) return res.status(404).json({ error: 'Source not found' });
    ensureParentDir(dst);
    fs.renameSync(src, dst);
    return res.json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function moveFile(req, res) {
  // alias of rename for clarity
  return renameFile(req, res);
}

export async function deleteFile(req, res) {
  try {
    const { path: p } = req.body || {};
    const target = resolveSafe(p);
    if (!fs.existsSync(target)) return res.status(404).json({ error: 'File not found' });
    fs.unlinkSync(target);
    return res.json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
