import MongoStore from 'connect-mongo';
import session from 'express-session';
import { RequestHandlerCustom } from '../interfaces/sessionInterface';
import { MONGO_URI, SESSION_SECRET } from '../config/config';

if (!SESSION_SECRET) {
  throw new Error('SESSION_SECRET environment variable is not set');
}

export const sessionMiddleware = session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: MONGO_URI,
    collectionName: 'sessions',
    ttl: 7 * 24 * 60 * 60, // 7 days
    autoRemove: 'interval',
    autoRemoveInterval: 120, // Eliminar expirados cada 2 horas
  }),
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 1 semana
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  },
}) as RequestHandlerCustom;

export const sessionStore = sessionMiddleware.store;
