import { Router } from 'express';

export const eventsRoutes = Router();

eventsRoutes.get('/', (_req, res) => res.json({ success: true, data: [] }));
eventsRoutes.get('/:id', (_req, res) => res.json({ success: true, data: {} }));
eventsRoutes.post('/:id/register', (_req, res) => res.json({ success: true }));
eventsRoutes.delete('/:id/register', (_req, res) => res.json({ success: true }));
eventsRoutes.post('/:id/reminder', (_req, res) => res.json({ success: true }));
