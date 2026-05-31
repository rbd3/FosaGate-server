import { Request, Response, NextFunction } from 'express';

export function csrfMiddleware(req: Request, res: Response, next: NextFunction): void {
  const method = req.method;
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) {
    const csrfHeader = req.headers['x-csrf-token'];
    const sessionToken = req.session?.csrfToken;

    if (!sessionToken || csrfHeader !== sessionToken) {
      res.status(403).json({ error: 'Invalid CSRF token' });
      return;
    }
  }
  next();
}
