import { useContext } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { URL } from '../../config/config';
import { useSocket } from '../../hooks/useSocket';
import './css/NavBar.css';

export const NavBar = () => {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { socket } = useSocket();

  const image = `${URL}/${user?.avatar}`;

  const handleLogout = async () => {
    if(window.confirm('Are you sure you want to logout?')) {
      try {
        socket?.disconnect();
        logout();
        navigate('/login');
      } catch (error) {
        console.log('Logout failed:', error);
      }
    }
  };

  return (
    <header className='header'>
      <nav className='navbar'>
        <img src="/speech.svg" alt="Logo" className="navbar-logo" />
        <h1>oneChat</h1>
        <div className='navbar-user-info'>
          <img src={image} alt={user?.alias}/>
          <p>Signed in as: {user?.alias}</p>
        </div>
        <button className='logout-button' onClick={handleLogout}>Logout</button>

      </nav>
    </header>
  );
};
