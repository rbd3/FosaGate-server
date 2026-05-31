import { Router } from 'express';
import { asyncHandler } from '../utils.js';

const router = Router();

router.post('/', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/:id/delegations', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.get('/:id/delegations', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/:id/revoke', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

router.post('/revoke-all', asyncHandler(async (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
}));

export default router;
