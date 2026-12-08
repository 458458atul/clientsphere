import { Router } from 'express';
import { createLead, getLeads, updateLeadStatus } from '../controllers/lead.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate';
import { createLeadSchema } from '../validations/lead.validation';

const router = Router();
router.use(authenticate);

router.post('/', validate(createLeadSchema), createLead);
router.get('/', getLeads);
router.patch('/:id/status', updateLeadStatus); // <-- NEW ROUTE

export default router;