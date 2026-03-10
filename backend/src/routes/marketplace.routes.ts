import { Router } from 'express';

export const marketplaceRoutes = Router();

marketplaceRoutes.get('/', (_req, res) => res.json({ success: true, data: [] }));
marketplaceRoutes.get('/:id', (_req, res) => res.json({ success: true, data: {} }));
marketplaceRoutes.post('/', (_req, res) => res.json({ success: true }));
marketplaceRoutes.patch('/:id', (_req, res) => res.json({ success: true }));
marketplaceRoutes.post('/:id/offers', (_req, res) => res.json({ success: true }));
