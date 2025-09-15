import { useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { AuthContext } from '../context/auth/AuthContext';
import { URL } from '../config/config';
import { Message } from '../interfaces/chatInterface';
import { User } from '../interfaces/userInterface';

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const { isAuthenticated } = useContext(AuthContext);

  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const { user } = useContext(AuthContext);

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

  useEffect(() => {
    socket?.on('latest-messages', (messages: Message[]) => {
      setMessages(messages);
    });

    socket?.on('receive-message', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket?.on('online-users', (onlineUsers: User[]) => {
      const filteredUsers = onlineUsers.filter((u) => u.alias !== user?.alias);
      setUsers(filteredUsers);
    });

    return () => {
      socket?.off('latest-messages');
      socket?.off('receive-message');
      socket?.off('online-users');
    };
  }, [socket, user]);

  const emit = (msg: string) => {
    socket?.emit('send-message', msg.trim());
  };

  const disconnect = () => {
    socket?.disconnect();
  };

  return { socket, messages, users, emit, disconnect };
};
