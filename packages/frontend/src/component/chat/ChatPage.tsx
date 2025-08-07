import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { NavBar } from './NavBar';
import { ChatInput } from './ChatInput';
import { UserList } from './UserList';
import { MessageList } from './MessageList';
import { Message } from '../../interfaces/chatInterface';
import { User } from '../../interfaces/userInterface';
import { useSocket } from '../../hooks/useSocket';
import './css/chatPage.css';

export const ChatPage = () => {
  const [ messages, setMessages ] = useState<Message[]>([]);
  const [ users, setUsers ] = useState<User[]>([]);

  const { user } = useContext(AuthContext);
  const { socket } = useSocket();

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
      socket?.off('receive-message');
      socket?.off('online-users');
      socket?.off('latest-messages');
    };
  }, [socket]);

  return (
    <>
      <NavBar socket={ socket }/>
      <div className='chat-container'>
        <UserList users={users} />
        <div className='chat-main'>
          <MessageList messages={messages} currentUser={user?.alias || '' }/>
        </div>
      </div>
      <ChatInput socket={ socket }/>
    </>
  );
};
