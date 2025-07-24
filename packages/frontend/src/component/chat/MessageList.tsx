import { Avatar } from './Avatar';
import './messageList.css';

const formatDate = (dateInput: string | Date) => {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);

  if (isNaN(date.getTime())) {
    console.error('Invalid date input:', dateInput);
    return 'Invalid Date';
  }

  const dia = date.getDate();
  const mes = date.getMonth() + 1;
  const anio = date.getFullYear();
  const hora = date.getHours();
  const minutos = date.getMinutes();

  return `${dia}/${mes}/${anio} ${hora}:${minutos}`;
};

export const MessageList = () => {
  return (
    <div className="message-list-container">
      <div
        className="message-item">
        <div className="message-header">
          <Avatar src={''} alt={'User test'} size="small" />
          <div className="message-info">
            <span className="message-user">User Test</span>
            <span className="message-time">
              {formatDate(new Date())}
            </span>
          </div>
        </div>
        <div className="message-content">
          <p>Hello, world!</p>
        </div>
      </div>
    </div>
  );
};
