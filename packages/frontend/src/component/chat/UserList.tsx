import { User } from '../../interfaces/userInterface';
import { Avatar } from './Avatar';
import './css/userList.css';

export const UserList = ({ users }:{ users: User[] }) => {

  const handleUserSelect = (user: User) => {
    // TODO: Implement user selection and private chat
    console.log('Selected user:', user);
  };

  return (
    <div className="user-list-container">
      <h3 className="user-list-title">Connected users ({users.length})</h3>
      <ul className="user-list">
        { users.map((user) => (
          <li
            key={user._id}
            className="user-item"
            onClick={() => {
              handleUserSelect(user);
            }}
          >
            <div className="user-info">
              <Avatar src={user.avatar} alt={user.alias} size="small" />
              <span className="user-alias">{user.alias}</span>
            </div>
            <div className="online-indicator" />
          </li>
        )) }
      </ul>
    </div>
  );
};
