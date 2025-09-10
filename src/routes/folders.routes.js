import { Router } from 'express';
import * as ctrl from '../controllers/folders.controller.js';

const router = Router();

router.post('/folders', ctrl.createFolder);
router.get('/folders', ctrl.listFolder);
router.delete('/folders', ctrl.deleteFolder);

export default router;
