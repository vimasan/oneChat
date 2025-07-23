import MongoStore from 'connect-mongo';
import { RequestHandler } from 'express';
import { Session } from 'express-session';

export interface SessionWithUser extends Session {
  user: {
    id: string;
    alias: string;
    avatar: string;
    lastConnection: Date;
  };
}

export interface RequestHandlerCustom extends RequestHandler {
  store: MongoStore;
}
