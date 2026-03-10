import { Router } from 'express';

export const servicesRoutes = Router();

servicesRoutes.get('/providers', (_req, res) => res.json({ success: true, data: [] }));
servicesRoutes.get('/providers/:id', (_req, res) => res.json({ success: true, data: {} }));
servicesRoutes.post('/bookings', (_req, res) => res.json({ success: true }));
servicesRoutes.get('/bookings/:id', (_req, res) => res.json({ success: true, data: {} }));
servicesRoutes.patch('/bookings/:id/status', (_req, res) => res.json({ success: true }));
