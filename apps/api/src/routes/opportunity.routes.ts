import { Router } from 'express';
import { createOpportunity, getOpportunities, updateOpportunityStage } from '../controllers/opportunity.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
router.use(authenticate);

router.post('/', createOpportunity);
router.get('/', getOpportunities);
router.patch('/:id/stage', updateOpportunityStage); // <-- NEW ROUTE

export default router;