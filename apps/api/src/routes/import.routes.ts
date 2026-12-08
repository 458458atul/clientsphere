import { Router } from 'express';
import { importLeads } from '../controllers/import.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
router.use(authenticate);

router.post('/', importLeads);

export default router;