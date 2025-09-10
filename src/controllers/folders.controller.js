import fs from 'fs';
import path from 'path';
import { resolveSafe } from '../utils/paths.js';

export async function createFolder(req, res) {
  try {
    const { path: p } = req.body || {};
    const target = resolveSafe(p);
    fs.mkdirSync(target, { recursive: true });
    return res.status(201).json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function listFolder(req, res) {
  try {
    const p = req.query.path || '';
    const target = resolveSafe(p);
    const items = fs.readdirSync(target, { withFileTypes: true }).map(d => ({
      name: d.name,
      type: d.isDirectory() ? 'dir' : 'file',
    }));
    return res.json({ ok: true, items });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function deleteFolder(req, res) {
  try {
    const { path: p } = req.body || {};
    const target = resolveSafe(p);
    fs.rmdirSync(target);
    return res.json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
