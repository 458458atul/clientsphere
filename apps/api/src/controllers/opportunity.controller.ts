import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const createOpportunity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, amount, stage, companyId } = req.body;
    const userId = req.user?.id;

    const opportunity = await prisma.opportunity.create({
      data: {
        name,
        amount: parseFloat(amount) || 0,
        stage: stage || 'PROSPECTING',
        companyId: companyId || null,
        ownerId: userId,
      },
    });

    res.status(201).json({ status: 'success', data: opportunity });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to create opportunity' });
  }
};

export const getOpportunities = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const opportunities = await prisma.opportunity.findMany({
      where: { ownerId: req.user?.id },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ status: 'success', data: opportunities });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch opportunities' });
  }
};

export const updateOpportunityStage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { stage } = req.body;
    const userId = req.user?.id;

    // Check ownership
    const existingOpp = await prisma.opportunity.findFirst({
      where: { id, ownerId: userId },
    });

    if (!existingOpp) {
      res.status(404).json({ status: 'error', message: 'Opportunity not found or unauthorized' });
      return;
    }

    const updatedOpp = await prisma.opportunity.update({
      where: { id },
      data: { stage },
    });

    res.status(200).json({ status: 'success', data: updatedOpp });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to update opportunity stage' });
  }
};