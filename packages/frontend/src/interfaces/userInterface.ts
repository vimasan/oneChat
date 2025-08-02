export interface User {
  _id: string;
  avatar: string;
  alias: string;
  email: string;
  lastConnection?: Date;
}