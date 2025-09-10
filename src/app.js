import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { apiKeyGuard } from './middleware/apiKeyGuard.js';
import filesRouter from './routes/files.routes.js';
import foldersRouter from './routes/folders.routes.js';
import uploadRouter from './routes/upload.routes.js';
import metaRouter from './routes/meta.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(morgan('dev'));

// Basic global rate limit
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 1000 });
app.use(limiter);

// Optional API key auth (enabled when API_KEY is set)
app.use(apiKeyGuard);

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api', filesRouter);
app.use('/api', foldersRouter);
app.use('/api', uploadRouter);
app.use('/api', metaRouter);

export default app;
