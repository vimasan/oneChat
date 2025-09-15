import { useContext } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { NavBar } from './NavBar';
import { ChatInput } from './ChatInput';
import { UserList } from './UserList';
import { MessageList } from './MessageList';
import { useSocket } from '../../hooks/useSocket';
import './css/chatPage.css';

export const ChatPage = () => {
  const { user } = useContext(AuthContext);
  const { messages, users } = useSocket();

  return (
    <>
      <NavBar/>
      <div className='chat-container'>
        <UserList users={users} />
        <div className='chat-main'>
          <MessageList messages={messages} currentUser={user?.alias || '' }/>
        </div>
      </div>
      <ChatInput/>
    </>
  );
};
