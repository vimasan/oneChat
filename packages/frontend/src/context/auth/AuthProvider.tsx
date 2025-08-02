import { ReactNode, useEffect, useState } from 'react';
import * as auth from '../../services/authService';
import { AuthContext } from './AuthContext';
import { authData } from '../../interfaces/authInterface';
import { User } from '../../interfaces/userInterface';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        setLoading(true);
        const res = await auth.currentUser();

        if (res.success === false) throw new Error(res.message);

        if (res.user) {
          setUser(res.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.log('Check session error: ', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await auth.login(email, password);

      if (res.success === false) throw new Error(res.message);
      setUser(res.user);
    } catch (error) {
      console.log('Login provider:', error);
      throw new Error('Login failed');
    }
  };

  const logout = async () => {
    try {
      await auth.logout();
      setUser(null);
    } catch (error) {
      console.log('Logout provider:', error);
      throw new Error('Logout failed!!!');
    }
  };

  const value: authData = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
  };

  return(
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );

};
