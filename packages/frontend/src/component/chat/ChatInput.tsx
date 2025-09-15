import { useState } from 'react';
import { useSocket } from '../../hooks/useSocket';
import './css/chatInput.css';

export const ChatInput = () => {
  const [message, setMessage] = useState('');
  const { emit } = useSocket();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(message.trim()) {
      emit(message);
    }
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
