export interface User {
  alias: string;
  email: string;
  password: string;
  avatar: string;
}

export interface UserWithId extends User {
  id: string;
}

export interface UserPublic extends Omit<User, 'password' | 'email'> {
  lastConnection: Date;
};

export interface UserPublicWithId extends UserPublic {
  id: string;
}

export type RegisterUser = Omit<User, 'avatar'>