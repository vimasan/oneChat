import { Avatar } from './Avatar';
import './userList.css';

export const UserList = () => {
  return (
    <div className="user-list-container">
      <h3 className="user-list-title">Usuarios Conectados (1)</h3>
      <ul className="user-list">
        <li
          className="user-item"
          onClick={() => {
            alert('Click in user');
          }}
        >
          <div className="user-info">
            <Avatar src={''} alt={'User test'} size="small" />
            <span className="user-alias">User Test</span>
          </div>
          <div className="online-indicator" />
        </li>
      </ul>
    </div>
  );
};
