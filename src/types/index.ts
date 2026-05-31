import 'express-session';

declare module 'express-session' {
  interface SessionData {
    userId?: string;
    walletAddress?: string;
    loginMethod?: string;
    csrfToken?: string;
  }
}

export interface User {
  id: string;
  wallets: string[];
  oidcSubject: string | null;
  oidcProvider: string | null;
  createdAt: any;
}
