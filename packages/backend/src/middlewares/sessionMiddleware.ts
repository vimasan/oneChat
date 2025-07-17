import MongoStore from 'connect-mongo';
import { RequestHandler } from 'express';
import session from 'express-session';

if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET environment variable is not set');
}

interface RequestHandlerCustom extends RequestHandler {
  store: MongoStore;
}

export const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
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
console.log('SessionMiddleware.store: ', sessionStore);
