import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [toast, setToast] = useState(null);
  const [logged, setLogged] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    setLogged(!!localStorage.getItem('token'));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGoogleLogin = () => {
    setToast('Login com Google em breve 🚧');
    // Futuro: window.location.href = "http://localhost:4001/auth/google";
  };

  const handleGitHubLogin = () => {
    window.location.href = 'http://localhost:4001/auth/github';
  };

  return (
    <div className="home-page">
      <header className="home-topbar">
        <div className="home-brand">
          <span className="brand-dot" />
          <span className="brand-name">TechShop</span>
        </div>
        <div className="home-top-actions">
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Alternar tema"
            title="Alternar tema"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          {logged ? (
            <button className="home-button primary small" onClick={() => navigate('/main')}>
              Ir para o app →
            </button>
          ) : (
            <Link to="/login" className="home-button ghost small">Entrar</Link>
          )}
        </div>
      </header>

      <main className="home-container">
        <div className="home-content">
          <span className="home-badge">✨ Nova experiência de compra</span>

          <h1>
            Bem-vindo à <span className="grad">TechShop</span>
          </h1>
          <p>
            Faça login para acessar recursos exclusivos, acompanhar seus pedidos
            e ter uma experiência personalizada.
          </p>

          <div className="home-actions">
            <Link to="/login" className="home-button primary">
              <span>Fazer Login</span>
              <span aria-hidden>→</span>
            </Link>
            <Link to="/register" className="home-button secondary">
              Criar Conta
            </Link>
          </div>

          <div className="social-login">
            <div className="social-divider">
              <span>ou continue com</span>
            </div>

            <button onClick={handleGoogleLogin} className="home-button google">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.26-.96 2.33-2.04 3.05l3.3 2.56c1.92-1.77 3.03-4.38 3.03-7.48 0-.72-.06-1.41-.18-2.08H12z"/>
                <path fill="#34A853" d="M12 22c2.74 0 5.04-.9 6.72-2.44l-3.3-2.56c-.91.61-2.07.97-3.42.97-2.63 0-4.86-1.78-5.66-4.16H2.9v2.64A10 10 0 0 0 12 22z"/>
                <path fill="#4A90E2" d="M6.34 13.81A6 6 0 0 1 6 12c0-.63.11-1.24.31-1.81V7.55H2.9A10 10 0 0 0 2 12c0 1.6.38 3.11 1.06 4.45l3.28-2.64z"/>
                <path fill="#FBBC05" d="M12 6.03c1.49 0 2.82.51 3.87 1.52l2.9-2.9A9.97 9.97 0 0 0 12 2 10 10 0 0 0 2.9 7.55l3.44 2.64C7.14 7.81 9.37 6.03 12 6.03z"/>
              </svg>
              Entrar com Google
            </button>

            <button onClick={handleGitHubLogin} className="home-button github">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.08.79 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/>
              </svg>
              Entrar com GitHub
            </button>
          </div>

          <div className="forgot-password">
            Esqueceu sua senha? <Link to="/recovery">Recuperar acesso</Link>
          </div>
        </div>
      </main>

      <footer className="home-footer">
        <span>© {new Date().getFullYear()} TechShop</span>
        <span className="sep">·</span>
        <a href="#termos">Termos</a>
        <span className="sep">·</span>
        <a href="#privacidade">Privacidade</a>
        <span className="sep">·</span>
        <a href="#contato">Contato</a>
      </footer>

      {toast && <div className="home-toast">{toast}</div>}
    </div>
  );
}