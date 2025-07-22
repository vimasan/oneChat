import { Session } from 'express-session';

export interface SessionWithUser extends Session {
  user: {
    id: string;
    alias: string;
    avatar: string;
    lastConnection: Date;
  };
}