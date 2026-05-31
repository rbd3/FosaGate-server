import { Router } from 'express';
import { asyncHandler } from '../utils.js';

const router = Router();

router.get('/', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/:id/read', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/read-all', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

export default router;
