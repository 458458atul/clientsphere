import { z } from 'zod';

export const createCompanySchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Company name is required'),
    industry: z.string().optional(),
    website: z.string().url('Invalid website URL').optional().or(z.literal('')),
  }),
});

export const createContactSchema = z.object({
  body: z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    phone: z.string().optional(),
    companyIds: z.array(z.string().uuid()).optional(), // Array of company IDs
  }),
});