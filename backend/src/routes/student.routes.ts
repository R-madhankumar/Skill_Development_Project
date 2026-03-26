import { Router } from 'express';
import { getMe, updateHandles } from '../controllers/student.controller';
import { protect } from '../middleware/protect';

const router = Router();

router.get('/me', protect, getMe);
router.put('/handles', protect, updateHandles);

export default router;