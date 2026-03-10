import { Router } from 'express';

export const authRoutes = Router();

authRoutes.post('/signup', (_req, res) => res.json({ success: true }));
authRoutes.post('/login', (_req, res) => res.json({ success: true }));
authRoutes.post('/verify-otp', (_req, res) => res.json({ success: true }));
authRoutes.post('/refresh-token', (_req, res) => res.json({ success: true }));
authRoutes.post('/logout', (_req, res) => res.json({ success: true }));
