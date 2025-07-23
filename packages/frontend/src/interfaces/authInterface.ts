export interface User {
  id: string;
  avatar: string;
  alias: string;
  email: string;
  lastConnection?: Date;
}

export interface authData {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}