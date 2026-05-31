import { Router } from 'express';
import { asyncHandler } from '../utils.js';

const router = Router();

router.get('/session', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/logout', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

export default router;
