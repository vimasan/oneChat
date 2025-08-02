import http from 'http';
import app from './app';
import { BACKEND_URL, PORT } from './config/config';
import { Server } from 'socket.io';
import { sessionMiddleware } from './middlewares/sessionMiddleware';
import cookieParser from 'cookie-parser';
import { configureSocket } from './utils/socketUtils';

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true
  },
  connectionStateRecovery: {
    maxDisconnectionDuration: 10000,
    skipMiddlewares: false
  }
});

io.engine.use((req, res, next) => {
  req.originalUrl = req.url;
  req.sessionStore = (sessionMiddleware as any).sessionStore;
  req.cookie = cookieParser.JSONCookies(req.headers.cookie || '');

  sessionMiddleware(req, res, next);
});

configureSocket(io);

const port = PORT || 3000;
httpServer.listen(port, () => {
  console.log(`Server running on port ${BACKEND_URL}`);
});
