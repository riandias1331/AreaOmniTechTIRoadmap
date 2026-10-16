import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import Login from './pages/Login.jsx';
import Booking from './pages/Booking.jsx';
import MyAppointments from './pages/MyAppointments.jsx';
import Admin from './pages/Admin.jsx';

function Guard({ children, admin }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Carregando...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav>
        <Link to="/" className="brand">💈 Barbearia</Link>
        <div>
          {user && <Link to="/">Agendar</Link>}
          {user && <Link to="/meus">Meus horários</Link>}
          {user?.role === 'admin' && <Link to="/admin">Painel</Link>}
          {user ? <button className="link" onClick={logout}>Sair ({user.name.split(' ')[0]})</button> : <Link to="/login">Entrar</Link>}
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Guard><Booking /></Guard>} />
          <Route path="/meus" element={<Guard><MyAppointments /></Guard>} />
          <Route path="/admin" element={<Guard admin><Admin /></Guard>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}
