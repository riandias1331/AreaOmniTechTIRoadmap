import React from 'react';

export default function ConversationList({ conversations, currentId, onSelect }) {
  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      {conversations.map(conv => (
        <div
          key={conv._id}
          onClick={() => onSelect(conv._id)}
          style={{
            padding: '15px 20px',
            borderBottom: '1px solid #34495e',
            background: conv._id === currentId ? '#34495e' : 'transparent',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#34495e'}
          onMouseLeave={(e) => {
            if (conv._id !== currentId) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>
            {conv.title}
          </h4>
          <p style={{ margin: '5px 0 0', fontSize: '0.8rem', opacity: 0.6, color: '#ccc' }}>
            {new Date(conv.updatedAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}