import { createContext } from 'react';
import { authData } from '../../interfaces/authInterface';

export const AuthContext = createContext<authData>({} as authData);
