import dotenv from 'dotenv';

const ENVIRONMENT = process.env.NODE_ENV || 'local';
dotenv.config({ override: true, path: `.env.${ENVIRONMENT}` });

export const {
  MONGO_URI,
  SESSION_SECRET,
  BACK_PORT,
  BACK_URL,
  FRONT_PORT,
  FRONT_URL
} = process.env;

if (!MONGO_URI || !SESSION_SECRET || !BACK_PORT || !BACK_URL || !FRONT_PORT || !FRONT_URL) {
  throw new Error('Missing environment variables');
}

export const BACKEND_URL = `${BACK_URL}:${BACK_PORT}`;
export const FRONTEND_URL = `${FRONT_URL}:${FRONT_PORT}`;
export const PORT = BACK_PORT;

