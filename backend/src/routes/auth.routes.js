import { Router } from 'express';
import { signup, login, verify } from '../controllers/auth.controller.js';

const router = Router();

router.get('/verify/:token', verify);
router.post('/signup', signup);
router.post('/login', login);

export default router;