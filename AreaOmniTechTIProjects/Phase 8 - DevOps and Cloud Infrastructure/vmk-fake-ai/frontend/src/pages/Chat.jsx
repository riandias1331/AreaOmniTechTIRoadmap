import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import ConversationList from '../components/ConversationList';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadConversations();
  }, [user, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    try {
      const response = await api.get('/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Erro ao carregar conversas:', error);
    }
  };

  const loadConversation = async (id) => {
    try {
      const response = await api.get(`/conversations/${id}`);
      setMessages(response.data.messages);
      setCurrentConversation(response.data.conversation);
    } catch (error) {
      console.error('Erro ao carregar conversa:', error);
    }
  };

  const handleSendMessage = async (content) => {
    if (!content.trim()) return;

    // Adiciona mensagem do usuário imediatamente
    const userMessage = {
      role: 'user',
      content,
      _id: Date.now(),
      createdAt: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await api.post('/ai/chat', {
        message: content,
        conversationId: currentConversation?._id
      });

      // Atualiza com as mensagens do servidor
      setMessages(prev => {
        const newMessages = [...prev];
        // Remove a mensagem temporária e adiciona as reais
        return prev.filter(m => m._id !== userMessage._id)
          .concat([response.data.userMessage, response.data.assistantMessage]);
      });

      if (!currentConversation) {
        setCurrentConversation(response.data.conversation);
        loadConversations(); // Recarrega lista de conversas
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      alert('Erro ao comunicar com a IA');
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setCurrentConversation(null);
  };

  const styles = {
    container: { display: 'flex', height: '100vh' },
    sidebar: { width: '280px', background: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column' },
    main: { flex: 1, display: 'flex', flexDirection: 'column', background: '#f0f2f5' },
    header: { padding: '20px', background: 'white', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    chatArea: { flex: 1, overflowY: 'auto', padding: '20px' },
    inputArea: { padding: '20px', background: 'white', borderTop: '1px solid #ddd' }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={{ padding: '20px', borderBottom: '1px solid #34495e' }}>
          <h2 style={{ margin: 0 }}>🤖 VMK AI</h2>
          <p style={{ margin: '10px 0 0', fontSize: '0.9rem', opacity: 0.8 }}>
            Olá, {user?.name}
          </p>
        </div>

        <div style={{ padding: '20px' }}>
          <button
            onClick={handleNewChat}
            style={{
              width: '100%',
              padding: '12px',
              background: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            + Nova Conversa
          </button>
        </div>

        <ConversationList
          conversations={conversations}
          currentId={currentConversation?._id}
          onSelect={loadConversation}
        />
      </div>

      {/* Main Chat */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h3>{currentConversation?.title || 'Nova conversa'}</h3>
          <button
            onClick={logout}
            style={{
              padding: '8px 16px',
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Sair
          </button>
        </div>

        <div style={styles.chatArea}>
          <MessageList messages={messages} loading={loading} />
          <div ref={messagesEndRef} />
        </div>

        <div style={styles.inputArea}>
          <MessageInput onSend={handleSendMessage} disabled={loading} />
        </div>
      </div>
    </div>
  );
}