import { Navigate } from 'react-router-dom'
import { paginaInicial, useAuth } from '../auth.jsx'

/** Só deixa passar quem estiver logado com um dos papéis informados. */
export function RequireRole({ roles, children }) {
  const { usuario, carregando } = useAuth()
  if (carregando) return <p className="carregando">Carregando…</p>
  if (!usuario) return <Navigate to="/login" replace />
  if (!roles.includes(usuario.papel)) return <Navigate to={paginaInicial(usuario.papel)} replace />
  return children
}

/** Telas de login/registro: quem já está logado vai direto para a sua página. */
export function PublicOnly({ children }) {
  const { usuario, carregando } = useAuth()
  if (carregando) return <p className="carregando">Carregando…</p>
  if (usuario) return <Navigate to={paginaInicial(usuario.papel)} replace />
  return children
}
