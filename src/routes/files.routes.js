import { Router } from 'express';
import * as ctrl from '../controllers/files.controller.js';

const router = Router();

router.post('/files', ctrl.createFile);
router.get('/files', ctrl.readFile);
router.put('/files', ctrl.updateFile);
router.patch('/files/rename', ctrl.renameFile);
router.patch('/files/move', ctrl.moveFile);
router.delete('/files', ctrl.deleteFile);

export default router;
