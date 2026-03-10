import express from 'express';
import cors from 'cors';
import { authRoutes } from './routes/auth.routes';
import { placesRoutes } from './routes/places.routes';
import { eventsRoutes } from './routes/events.routes';
import { marketplaceRoutes } from './routes/marketplace.routes';
import { servicesRoutes } from './routes/services.routes';
import { communityRoutes } from './routes/community.routes';
import { jobsRoutes } from './routes/jobs.routes';
import { emergencyRoutes } from './routes/emergency.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/places', placesRoutes);
app.use('/api/v1/events', eventsRoutes);
app.use('/api/v1/shops', marketplaceRoutes);
app.use('/api/v1/services', servicesRoutes);
app.use('/api/v1/community', communityRoutes);
app.use('/api/v1/jobs', jobsRoutes);
app.use('/api/v1/emergency', emergencyRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true, service: 'my-neemuch-api' });
});

app.listen(4000, () => {
  console.log('API running on :4000');
});
