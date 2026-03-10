import { Router } from 'express';

export const communityRoutes = Router();

communityRoutes.get('/posts', (_req, res) => res.json({ success: true, data: [] }));
communityRoutes.post('/posts', (_req, res) => res.json({ success: true }));
communityRoutes.post('/posts/:id/like', (_req, res) => res.json({ success: true }));
communityRoutes.post('/posts/:id/comments', (_req, res) => res.json({ success: true }));
communityRoutes.post('/posts/:id/report', (_req, res) => res.json({ success: true }));
