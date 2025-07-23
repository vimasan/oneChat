//import 'dotenv/config';
import express from 'express';
import authRouter from './routers/authRouter';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db';

import helmet from 'helmet';
import cors from 'cors';
import { sessionMiddleware } from './middlewares/sessionMiddleware';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';
import path from 'path';

import dotenv from 'dotenv';
const ENVIRONMENT = process.env.NODE_ENV || 'local';
dotenv.config({ override: true, path: `.env.${ENVIRONMENT}` });

connectDB();

const app = express();
app.disable('x-powered-by');
app.use(express.json());
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      // eslint-disable-next-line quotes
      "img-src": ["'self'", "data:", "blob:", "http://localhost:3000"]
    }
  },
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  exposedHeaders: ['set-cookie']
}));


app.use(sessionMiddleware);

const limit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use(limit);

// Servir archivos estáticos desde la carpeta 'uploads'
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsPath = path.join(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsPath, {
  setHeaders: (res) => {
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    res.set('Cache-Control', 'public, max-age=31536000');
  } }
));

app.use('/api/auth', authRouter);

// Manejo de errores
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Error interno en el servidor!' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🚀 App is listening on http://localhost:${port}`);
});
