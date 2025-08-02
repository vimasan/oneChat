import MongoStore from 'connect-mongo';
import { RequestHandler } from 'express';
import { Session } from 'express-session';
import { UserPublicWithId } from './userInterfaces';

export interface SessionWithUser extends Session {
  user: UserPublicWithId;
}

export interface RequestHandlerCustom extends RequestHandler {
  store: MongoStore;
}
