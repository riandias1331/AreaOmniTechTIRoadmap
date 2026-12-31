import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './auth.css';

const strengthOf = (pw) => {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s; // 0..5
};

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const strength = strengthOf(formData.password);
  const strengthLabel = ['', 'Muito fraca', 'Fraca', 'Média', 'Forte', 'Muito forte'][strength];
  const strengthClass = ['', 's1', 's2', 's3', 's4', 's5'][strength];

  const validate = () => {
    if (formData.name.trim().length < 2) return 'Informe seu nome completo';
    if (!formData.email.includes('@')) return 'Informe um email válido';
    if (formData.password.length < 6) return 'A senha deve ter pelo menos 6 caracteres';
    if (formData.password !== formData.confirmPassword) return 'As senhas não coincidem';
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
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Erro ao criar conta');

      setSuccessMessage('Conta criada! Redirecionando para login...');
      setTimeout(() => navigate('/login', { replace: true }), 1800);
    } catch (err) {
      setError(err.message || 'Erro ao criar conta');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className={`auth-card ${shake ? 'shake' : ''}`}>
        <Link to="/" className="auth-back">← Voltar ao Hub</Link>

        <div className="auth-tabs">
          <Link to="/login" className="auth-tab">Entrar</Link>
          <span className="auth-tab active">Cadastrar</span>
        </div>

        <div className="auth-header">
          <div className="auth-icon">✨</div>
          <h1 className="auth-text">Criar conta</h1>
          <p className="auth-sub">Leva menos de 1 minuto</p>
        </div>

        {error && (
          <div className="error-message" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}
        {successMessage && (
          <div className="success-message" role="status">
            <span>✅</span> {successMessage}
          </div>
        )}

        <form className="auth-inputs" onSubmit={handleSubmit} noValidate>
          <div className="auth-input">
            <span className="input-icon">👤</span>
            <input
              type="text"
              name="name"
              placeholder="Nome completo"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              aria-label="Nome completo"
              required
            />
          </div>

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
              autoComplete="new-password"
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

          {formData.password && (
            <div className="strength">
              <div className={`strength-bar ${strengthClass}`}>
                <span style={{ width: `${(strength / 5) * 100}%` }} />
              </div>
              <small className={`strength-label ${strengthClass}`}>{strengthLabel}</small>
            </div>
          )}

          <div className="auth-input">
            <span className="input-icon">🔒</span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirmar senha"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              aria-label="Confirmar senha"
              required
              minLength={6}
            />
            {formData.confirmPassword && (
              <span className="match-icon">
                {formData.password === formData.confirmPassword ? '✅' : '❌'}
              </span>
            )}
          </div>

          <button type="submit" className="auth-submit-button" disabled={loading}>
            {loading ? (
              <><span className="spinner" /> Criando conta…</>
            ) : (
              <>Cadastrar <span aria-hidden>→</span></>
            )}
          </button>
        </form>

        <div className="auth-switch">
          Já tem uma conta? <Link to="/login">Faça login aqui</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;