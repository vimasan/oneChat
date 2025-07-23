import { useContext } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';

export const ChatPage = () => {
  const { logout, user } = useContext(AuthContext);
  console.log('user:', user);
  console.log('user.avatar:', user?.avatar);

  return (
    <>
      <h1>ChatPage</h1>
      <h2>You are logged with:</h2>

      <p>{user?.alias}</p>
      <p>{user?.avatar}</p>
      <p>{user?.lastConnection?.toString()}</p>
      <button onClick={() => logout()}>Logout</button>
    </>
  );
};
