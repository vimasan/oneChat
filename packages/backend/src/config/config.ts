import dotenv from 'dotenv';

const ENVIRONMENT = process.env.NODE_ENV || 'local';
dotenv.config({ override: true, path: `.env.${ENVIRONMENT}` });

export const {
  MONGO_URI,
  SESSION_SECRET,
  PORT,
} = process.env;

export const BACKEND_URL = `http://localhost:${PORT}`;
export const FRONTEND_URL = 'http://localhost:5173';
