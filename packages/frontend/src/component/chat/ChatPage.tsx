import { useContext } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { NavBar } from './NavBar';
import { ChatInput } from './ChatInput';
import { UserList } from './UserList';
import { MessageList } from './MessageList';
import './chatPage.css';

export const ChatPage = () => {
  const { user } = useContext(AuthContext);
  console.log('user:', user);
  console.log('user.avatar:', user?.avatar);

  return (
    <>
      <NavBar />
      <div className='chat-container'>
        <UserList />
        <div className='chat-main'>
          <MessageList />
        </div>
      </div>
      <ChatInput />
    </>
  );
};
