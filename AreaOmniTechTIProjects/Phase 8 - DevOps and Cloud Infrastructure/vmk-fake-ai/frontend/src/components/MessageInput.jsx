import React, { useState } from 'react';

export default function MessageInput({ onSend, disabled }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Digite sua mensagem..."
        disabled={disabled}
        style={{
          flex: 1,
          padding: '12px',
          border: '1px solid #ddd',
          borderRadius: '5px',
          fontSize: '1rem',
          outline: 'none'
        }}
      />
      <button
        type="submit"
        disabled={disabled || !message.trim()}
        style={{
          padding: '12px 24px',
          background: disabled ? '#ccc' : '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontSize: '1rem'
        }}
      >
        Enviar
      </button>
    </form>
  );
}