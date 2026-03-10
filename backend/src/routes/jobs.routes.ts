import { Router } from 'express';

export const jobsRoutes = Router();

jobsRoutes.get('/', (_req, res) => res.json({ success: true, data: [] }));
jobsRoutes.get('/:id', (_req, res) => res.json({ success: true, data: {} }));
jobsRoutes.post('/', (_req, res) => res.json({ success: true }));
jobsRoutes.post('/:id/apply', (_req, res) => res.json({ success: true }));
