import { Request, Response, NextFunction } from 'express';

export function requireWallet(req: Request, res: Response, next: NextFunction): void {
  if (!req.session?.walletAddress) {
    res.status(403).json({ error: 'Wallet not connected' });
    return;
  }
  next();
}
