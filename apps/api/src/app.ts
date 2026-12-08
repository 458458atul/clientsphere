import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import leadRoutes from './routes/lead.routes';
import crmRoutes from './routes/crm.routes';
import importRoutes from './routes/import.routes'; // <-- NEW
import opportunityRoutes from './routes/opportunity.routes'; // <-- NEW

const app: Application = express();

app.use(helmet());
app.use(cors({ origin: process.env.WEB_URL || 'http://localhost:3000' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/crm', crmRoutes);
app.use('/api/v1/import', importRoutes); // <-- NEW

app.use('/api/v1/opportunities', opportunityRoutes); // <-- NEW

app.get('/api/v1/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'success', message: 'ClientSphere API is running' });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

export default app;