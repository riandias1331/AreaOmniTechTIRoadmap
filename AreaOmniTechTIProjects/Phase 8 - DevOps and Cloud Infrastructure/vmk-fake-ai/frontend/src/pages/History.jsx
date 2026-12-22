import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

export default function History() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadConversations();
  }, [user, navigate]);

  const loadConversations = async () => {
    try {
      const response = await api.get('/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Erro ao carregar conversas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deletar esta conversa?')) {
      try {
        await api.delete(`/conversations/${id}`);
        setConversations(conversations.filter(c => c._id !== id));
      } catch (error) {
        alert('Erro ao deletar conversa');
      }
    }
  };

  const styles = {
    container: { maxWidth: '800px', margin: '0 auto', padding: '20px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'white', borderRadius: '10px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
    button: { padding: '5px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}>Carregando...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>👋 <strong>{user?.name}</strong></div>
        <div>
          <Link to="/chat" style={{ marginRight: '10px', color: '#3498db' }}>Voltar ao Chat</Link>
          <button onClick={logout} style={{ padding: '8px 16px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Sair</button>
        </div>
      </div>

      <h2>📋 Histórico de Conversas</h2>

      {conversations.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '50px' }}>Nenhuma conversa ainda</p>
      ) : (
        conversations.map(conv => (
          <div key={conv._id} style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3>{conv.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>
                  {new Date(conv.createdAt).toLocaleDateString('pt-BR')} - 
                  {conv.messages?.length || 0} mensagens
                </p>
              </div>
              <div>
                <Link to={`/chat?conversation=${conv._id}`} style={{ marginRight: '10px', color: '#3498db' }}>Abrir</Link>
                <button onClick={() => handleDelete(conv._id)} style={styles.button}>Deletar</button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}