import { Router } from 'express';
import multer from 'multer';
import { auth } from '../middleware/auth.js';
import {
  uploadImages,
  getPapers,
} from '../controllers/papers.controller.js';

const router = Router();
const upload = multer({ dest: 'tmp/' });


router.patch('/:id/images', auth, upload.array('images', 8), uploadImages);
router.get('/', getPapers);


export default router;