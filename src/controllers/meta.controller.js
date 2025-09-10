import fs from 'fs';
import path from 'path';
import { resolveSafe } from '../utils/paths.js';

export async function statPath(req, res) {
  try {
    const p = req.query.path || '';
    const target = resolveSafe(p);
    const st = fs.statSync(target);
    return res.json({
      ok: true,
      stats: {
        isFile: st.isFile(),
        isDirectory: st.isDirectory(),
        size: st.size,
        mtime: st.mtime,
        ctime: st.ctime,
      }
    });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
