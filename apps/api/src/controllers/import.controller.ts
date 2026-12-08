import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const importLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { leads } = req.body;
    const userId = req.user?.id;

    if (!Array.isArray(leads)) {
      res.status(400).json({ status: 'error', message: 'Invalid data format. Expected an array of leads.' });
      return;
    }

    let importedCount = 0;
    let duplicateCount = 0;
    const errors: string[] = [];

    for (const lead of leads) {
      try {
        // Deduplication logic: Check if email already exists
        // Note: We check globally for the same email to prevent duplicates
        if (lead.email) {
          const existingLead = await prisma.lead.findFirst({
            where: { email: lead.email }, // <-- Removed ownerId check so it checks globally
          });

          if (existingLead) {
            duplicateCount++;
            continue; 
          }
        }

        await prisma.lead.create({
          data: {
            firstName: lead.firstName || 'Unknown',
            lastName: lead.lastName || 'Unknown',
            email: lead.email || null,
            phone: lead.phone || null,
            status: 'NEW',
            score: 0,
            ownerId: userId,
          },
        });
        importedCount++;
      } catch (err: any) {
        errors.push(`Failed to import ${lead.email || 'Unknown'}: ${err.message}`);
      }
    }

    res.status(200).json({
      status: 'success',
      message: 'Import process completed',
      data: {
        totalProcessed: leads.length,
        imported: importedCount,
        duplicatesSkipped: duplicateCount,
        errors: errors.length > 0 ? errors : undefined,
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to process import' });
  }
};