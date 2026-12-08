import { Router } from 'express';
import { createCompany, createContact, getCompanies } from '../controllers/crm.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate';
import { createCompanySchema, createContactSchema } from '../validations/crm.validation';

const router = Router();

router.use(authenticate);

router.post('/companies', validate(createCompanySchema), createCompany);
router.get('/companies', getCompanies);
router.post('/contacts', validate(createContactSchema), createContact);

export default router;