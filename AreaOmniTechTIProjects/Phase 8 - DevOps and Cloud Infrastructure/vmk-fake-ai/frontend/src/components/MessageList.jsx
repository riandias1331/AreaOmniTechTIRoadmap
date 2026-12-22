import React from 'react';

export default function MessageList({ messages, loading }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {messages.map((msg) => (
        <div
          key={msg._id}
          style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
          }}
        >
          <div
            style={{
              maxWidth: '70%',
              padding: '12px 16px',
              borderRadius: '15px',
              background: msg.role === 'user' ? '#3498db' : '#e5e5ea',
              color: msg.role === 'user' ? 'white' : '#333',
              borderBottomRightRadius: msg.role === 'user' ? '5px' : '15px',
              borderBottomLeftRadius: msg.role === 'assistant' ? '5px' : '15px'
            }}
          >
            <p style={{ margin: 0, lineHeight: '1.5' }}>{msg.content}</p>
            <p style={{
              margin: '5px 0 0',
              fontSize: '0.7rem',
              opacity: 0.7,
              textAlign: 'right'
            }}>
              {new Date(msg.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>
      ))}
      
      {loading && (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{
            padding: '12px 16px',
            background: '#e5e5ea',
            borderRadius: '15px',
            borderBottomLeftRadius: '5px',
            color: '#333'
          }}>
            <div style={{ display: 'flex', gap: '5px' }}>
              <span style={{ animation: 'pulse 1s infinite' }}>⚪</span>
              <span style={{ animation: 'pulse 1s infinite 0.2s' }}>⚪</span>
              <span style={{ animation: 'pulse 1s infinite 0.4s' }}>⚪</span>
            </div>
            <style>{`
              @keyframes pulse {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
              }
            `}</style>
          </div>
        </div>
      )}
    </div>
  );
}