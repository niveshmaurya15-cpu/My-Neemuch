import { Router } from 'express';

export const placesRoutes = Router();

placesRoutes.get('/', (_req, res) => res.json({ success: true, data: [] }));
placesRoutes.get('/:id', (_req, res) => res.json({ success: true, data: {} }));
placesRoutes.get('/:id/nearby', (_req, res) => res.json({ success: true, data: [] }));
placesRoutes.get('/:id/reviews', (_req, res) => res.json({ success: true, data: [] }));
placesRoutes.post('/:id/reviews', (_req, res) => res.json({ success: true }));
