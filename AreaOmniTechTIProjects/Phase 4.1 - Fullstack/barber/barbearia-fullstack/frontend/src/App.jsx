import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { PublicOnly, RequireRole } from './components/RouteGuards.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Agendar from './pages/Agendar.jsx'
import MeusAgendamentos from './pages/MeusAgendamentos.jsx'
import AgendaBarbeiro from './pages/AgendaBarbeiro.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/registro" element={<PublicOnly><Registro /></PublicOnly>} />
        <Route path="/agendar" element={<RequireRole roles={['CLIENTE']}><Agendar /></RequireRole>} />
        <Route path="/meus-agendamentos" element={<RequireRole roles={['CLIENTE']}><MeusAgendamentos /></RequireRole>} />
        <Route path="/agenda" element={<RequireRole roles={['BARBEIRO']}><AgendaBarbeiro /></RequireRole>} />
        <Route path="/admin" element={<RequireRole roles={['ADMIN']}><Admin /></RequireRole>} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Route>
    </Routes>
  )
}
