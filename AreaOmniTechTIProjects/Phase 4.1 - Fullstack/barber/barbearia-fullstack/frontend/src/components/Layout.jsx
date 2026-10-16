import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

const menus = {
  CLIENTE: [
    { para: '/agendar', rotulo: 'Agendar' },
    { para: '/meus-agendamentos', rotulo: 'Meus horários' },
  ],
  BARBEIRO: [{ para: '/agenda', rotulo: 'Minha agenda' }],
  ADMIN: [{ para: '/admin', rotulo: 'Administração' }],
}

export default function Layout() {
  const { usuario, sair } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <header className="topo">
        <div className="topo-conteudo">
          <span className="marca">✂ Barbearia</span>
          <nav aria-label="Principal">
            {(menus[usuario?.papel] ?? []).map((m) => (
              <NavLink key={m.para} to={m.para}>{m.rotulo}</NavLink>
            ))}
          </nav>
          {usuario && (
            <div className="usuario">
              <span>{usuario.nome}</span>
              <button className="btn btn-fantasma" onClick={() => { sair(); navigate('/login') }}>Sair</button>
            </div>
          )}
        </div>
      </header>
      <main className="conteudo">
        <Outlet />
      </main>
    </>
  )
}
