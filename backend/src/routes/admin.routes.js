import { Router } from 'express';
import { seedStudents } from '../controllers/admin.controller.js';

const router = Router();
router.post('/seed-students', seedStudents);
export default router;