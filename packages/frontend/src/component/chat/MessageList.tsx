import { Message } from '../../interfaces/chatInterface';
import { Avatar } from './Avatar';
import './css/messageList.css';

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

export const MessageList = ({ messages, currentUser }: { messages: Message[], currentUser: string }) => {
  return (
    <div className="message-list-container">
      { messages.map((message: Message, index) => (
        <div key={index} className={`message-item ${message.from.alias === currentUser ? 'sent-message' : ''}`} >
          <div className="message-header">
            <Avatar src={message.from.avatar} alt={message.from.alias} size="small" />
            <div className="message-info">
              <span className="message-user">{message.from.alias}</span>
              <span className="message-time">
                {formatDate(message.timestamp)}
              </span>
            </div>
          </div>
          <div className="message-content">
            <p>{message.content}</p>
          </div>
        </div>
      )) }
    </div>
  );
};
