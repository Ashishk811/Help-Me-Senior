import { Router } from 'express';
import auth from './auth.routes.js';
import papers from './papers.routes.js';
import admin from './admin.routes.js';

const router = Router();
router.use('/auth', auth);
router.use('/papers', papers);
router.use('/admin', admin);
export default router;