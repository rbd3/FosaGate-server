import { config } from './config.js';
import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { ZodError } from 'zod';

import { sessionMiddleware } from './middleware/session.js';
import { csrfMiddleware } from './middleware/csrf.js';

import authSiweRouter from './routes/auth.siwe.js';
import authSessionRouter from './routes/auth.session.js';
import walletsRouter from './routes/wallets.js';
import agentsRouter from './routes/agents.js';
import notificationsRouter from './routes/notifications.js';

const app = express();

app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: config.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json({ limit: '100kb' }));

app.use(sessionMiddleware);
app.use(csrfMiddleware);

app.use('/auth/siwe', authSiweRouter);
app.use('/auth', authSessionRouter);
app.use('/wallets', walletsRouter);
app.use('/agents', agentsRouter);
app.use('/notifications', notificationsRouter);

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  // 1. Log error
  console.error(err);

  // 2. If ZodError
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation error',
      details: err.format()
    });
    return;
  }

  // 3. If has statusCode
  const statusCode = err.statusCode || err.status || 500;
  
  // 4. Send response
  if (config.NODE_ENV === 'production') {
    res.status(statusCode).json({ error: statusCode === 500 ? 'Internal server error' : err.message });
  } else {
    res.status(statusCode).json({
      error: err.message || 'Internal server error',
      stack: err.stack
    });
  }
});

app.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`);
});
