import dotenv from 'dotenv';
dotenv.config();

import fs from 'fs';
import path from 'path';
import app from './app.js';
import { getBaseDir } from './utils/paths.js';

const PORT = process.env.PORT || 3000;
const baseDir = getBaseDir();

if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
  console.log('Created STORAGE_DIR at', baseDir);
}

app.listen(PORT, () => {
  console.log(`File API ready on http://localhost:${PORT}`);
  console.log('Sandbox base directory:', baseDir);
});
