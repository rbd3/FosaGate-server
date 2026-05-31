import session from 'express-session';
import FirestoreStoreFactory from 'connect-session-firestore';
import { config } from '../config.js';
import { db } from '../db/firebase.js';

let sessionStore: session.Store;

if (config.NODE_ENV === 'production') {
  const FirestoreStore = FirestoreStoreFactory(session);
  sessionStore = new FirestoreStore({
    database: db,
  });
} else {
  console.warn('⚠ Using in-memory sessions. Do not use in production.');
  sessionStore = new session.MemoryStore();
}

export const sessionMiddleware = session({
  secret: config.SESSION_SECRET,
  name: 'fosagate.sid', // Custom cookie name
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true, // JavaScript cannot read it
    secure: config.NODE_ENV === 'production',
    sameSite: 'strict', // Strict for maximum CSRF protection
    maxAge: 24 * 60 * 60 * 1000, // 24 hours absolute lifetime
    path: '/',
  },
  store: sessionStore,
});
