import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import { errMsg } from '../api';

export default function Login() {
  const { user, login, register } = useAuth();
  const [isReg, setIsReg] = useState(false);
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try { await (isReg ? register(f) : login(f)); } catch (x) { setErr(errMsg(x)); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <form className="card narrow" onSubmit={submit}>
      <h2>{isReg ? 'Criar conta' : 'Entrar'}</h2>
      {isReg && <input placeholder="Nome" value={f.name} onChange={set('name')} required />}
      <input type="email" placeholder="E-mail" value={f.email} onChange={set('email')} required />
      <input type="password" placeholder="Senha (mín. 6)" value={f.password} onChange={set('password')} required />
      {err && <p className="error">{err}</p>}
      <button>{isReg ? 'Cadastrar' : 'Entrar'}</button>
      <button type="button" className="link" onClick={() => setIsReg(!isReg)}>
        {isReg ? 'Já tenho conta' : 'Não tenho conta'}
      </button>
    </form>
  );
}
