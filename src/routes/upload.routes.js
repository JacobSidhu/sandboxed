import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { resolveSafe, ensureParentDir } from '../utils/paths.js';

const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const dest = req.query.dest || '';
    const filename = req.query.name || (req.file?.originalname ?? 'upload.bin');

    const safeDir = resolveSafe(dest);
    if (!fs.existsSync(safeDir)) fs.mkdirSync(safeDir, { recursive: true });

    const finalPath = path.join(safeDir, filename);
    ensureParentDir(finalPath);
    fs.writeFileSync(finalPath, req.file?.buffer ?? Buffer.alloc(0));
    res.status(201).json({ ok: true, path: path.join(dest.replace(/^\/+/, ''), filename) });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
