import { useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { AuthContext } from '../context/auth/AuthContext';
import { URL } from '../config/config';

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      const socket = io(URL, {
        withCredentials: true,
        autoConnect: true,
        transports: ['websocket'],
        // auth: { token , id: user?.id },
      });
      setSocket(socket);

      return () => {
        socket.disconnect();
      };
    } else {
      setSocket(null);
    }
  }, [isAuthenticated]);

  return { socket };
};
