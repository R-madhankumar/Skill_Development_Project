import { Router } from 'express';
import { getStudents, exportStudents } from '../controllers/staff.controller';
import { protect } from '../middleware/protect';

const router = Router();

router.get('/students', protect, getStudents);
router.get('/export', protect, exportStudents);

export default router;