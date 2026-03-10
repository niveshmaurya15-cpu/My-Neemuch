import { Router } from 'express';

export const emergencyRoutes = Router();

emergencyRoutes.get('/contacts', (_req, res) => res.json({ success: true, data: [] }));
emergencyRoutes.get('/hospitals', (_req, res) => res.json({ success: true, data: [] }));
emergencyRoutes.post('/sos', (_req, res) => res.json({ success: true }));
