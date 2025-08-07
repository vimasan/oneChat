import { useState } from 'react';
import './css/chatInput.css';
import { Socket } from 'socket.io-client';

export const ChatInput = ({ socket } : { socket: Socket | null }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(message.trim()) {
      socket?.emit('send-message', message);
    }
    // sendMessage(message);
    setMessage(''); // Limpiar el campo de entrada
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className="chat-input-form">
        <textarea
          className="chat-input-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Escribe un mensaje..."
          rows={1}
        />

        <button
          disabled={!message.trim()}
          type="submit"
          className="chat-send-button"
        >
          Send
        </button>
      </form>
    </div>
  );
};
