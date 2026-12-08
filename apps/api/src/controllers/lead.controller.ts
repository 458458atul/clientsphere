import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, email, phone, status } = req.body;
    const userId = req.user?.id;

    const lead = await prisma.lead.create({
      data: {
        firstName,
        lastName,
        email: email || null,
        phone,
        status: status || 'NEW',
        ownerId: userId,
      },
    });

    res.status(201).json({ status: 'success', data: lead });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to create lead' });
  }
};

export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const leads = await prisma.lead.findMany({
      where: { ownerId: req.user?.id },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ status: 'success', data: leads });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch leads' });
  }
};

// NEW: Update Lead Status
export const updateLeadStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user?.id;

    // Check if lead exists and belongs to user
    const existingLead = await prisma.lead.findFirst({
      where: { id, ownerId: userId },
    });

    if (!existingLead) {
      res.status(404).json({ status: 'error', message: 'Lead not found or unauthorized' });
      return;
    }

    const updatedLead = await prisma.lead.update({
      where: { id },
      data: { status },
    });

    res.status(200).json({ status: 'success', data: updatedLead });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to update lead status' });
  }
};