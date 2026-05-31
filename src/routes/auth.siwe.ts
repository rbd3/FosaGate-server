import { Router } from 'express';
import { asyncHandler } from '../utils.js';

const router = Router();

router.get('/nonce', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/verify', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

export default router;
