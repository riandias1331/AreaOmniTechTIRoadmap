import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();

  /* Se já está logado, vai direto pro Main */
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) navigate('/main', { replace: true });
    else setChecking(false);
    // pré-preenche email se "lembrar de mim" foi marcado antes
    const savedEmail = localStorage.getItem('remember_email');
    if (savedEmail) {
      setFormData((f) => ({ ...f, email: savedEmail }));
      setRemember(true);
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!formData.email.includes('@')) return 'Informe um email válido';
    if (formData.password.length < 6) return 'A senha deve ter pelo menos 6 caracteres';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const v = validate();
    if (v) {
      setError(v);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Erro ao fazer login');

      setSuccessMessage('Login realizado! Redirecionando...');
      localStorage.setItem('token', data.token || '');
      localStorage.setItem('username', data.user?.username || data.user?.name || 'Usuário');
      if (remember) localStorage.setItem('remember_email', formData.email);
      else localStorage.removeItem('remember_email');

      setTimeout(() => navigate('/main', { replace: true, state: { fromLogin: true } }), 900);
    } catch (err) {
      setError(err.message || 'Erro ao processar login');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="auth-page">
        <div className="auth-card skeleton">
          <div className="sk-line w40" />
          <div className="sk-line w100" />
          <div className="sk-line w100" />
          <div className="sk-line w100" />
          <div className="sk-line w60" />
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className={`auth-card ${shake ? 'shake' : ''}`}>
        <Link to="/" className="auth-back">← Voltar ao Hub</Link>

        <div className="auth-tabs">
          <span className="auth-tab active">Entrar</span>
          <Link to="/register" className="auth-tab">Cadastrar</Link>
        </div>

        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h1 className="auth-text">Bem-vindo de volta</h1>
          <p className="auth-sub">Entre com sua conta para continuar</p>
        </div>

        {error && (
          <div className="error-message" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}
        {successMessage && (
          <div className="success-message login-success" role="status">
            <span>✅</span> {successMessage}
          </div>
        )}

        <form className="auth-inputs" onSubmit={handleSubmit} noValidate>
          <div className="auth-input">
            <span className="input-icon">📧</span>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              aria-label="Email"
              required
            />
          </div>

          <div className="auth-input">
            <span className="input-icon">🔒</span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Senha"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              aria-label="Senha"
              required
              minLength={6}
            />
            <button
              type="button"
              className="toggle-pass"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <div className="auth-row">
            <label className="remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span>Lembrar de mim</span>
            </label>
            <button type="button" className="forgot-password">Esqueceu a senha?</button>
          </div>

          <button type="submit" className="auth-submit-button" disabled={loading}>
            {loading ? (
              <><span className="spinner" /> Entrando…</>
            ) : (
              <>Entrar <span aria-hidden>→</span></>
            )}
          </button>
        </form>

        <div className="auth-switch">
          Não tem uma conta? <Link to="/register">Cadastre-se aqui</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;