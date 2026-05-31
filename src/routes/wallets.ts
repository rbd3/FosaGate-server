import { Router } from 'express';
import { asyncHandler } from '../utils.js';

const router = Router();

router.post('/link', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.delete('/:address', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

export default router;
