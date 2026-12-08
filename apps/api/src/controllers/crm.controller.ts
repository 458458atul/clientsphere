import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const createCompany = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, industry, website } = req.body;
    const company = await prisma.company.create({
      data: { name, industry, website, ownerId: req.user?.id },
    });
    res.status(201).json({ status: 'success', data: company });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to create company' });
  }
};

export const createContact = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, email, phone, companyIds } = req.body;
    const userId = req.user?.id;

    // Create contact and link to companies using the many-to-many relation
    const contact = await prisma.contact.create({
      data: {
        firstName,
        lastName,
        email: email || null,
        phone,
        ownerId: userId,
        companies: {
          create: companyIds?.map((id: string) => ({
            companyId: id,
          })) || [],
        },
      },
      include: {
        companies: { include: { company: true } }, // Return associated companies
      },
    });

    res.status(201).json({ status: 'success', data: contact });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to create contact' });
  }
};

export const getCompanies = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const companies = await prisma.company.findMany({
      where: { ownerId: req.user?.id },
      include: { contacts: { include: { contact: true } } },
    });
    res.status(200).json({ status: 'success', data: companies });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch companies' });
  }
};