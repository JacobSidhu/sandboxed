import { Router } from 'express';
import * as ctrl from '../controllers/meta.controller.js';

const router = Router();
router.get('/meta', ctrl.statPath);
export default router;
