import { useState } from 'react';
import './chatInput.css';

export const ChatInput = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
