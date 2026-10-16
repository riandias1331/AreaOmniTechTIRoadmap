import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, definirAoExpirarSessao, tokenStore } from './api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(Boolean(tokenStore.get()))

  const sair = useCallback(() => {
    tokenStore.clear()
    setUsuario(null)
  }, [])

  useEffect(() => {
    definirAoExpirarSessao(sair)
  }, [sair])

  // Ao abrir a página com um token salvo, recupera quem é o usuário.
  useEffect(() => {
    if (!tokenStore.get()) return
    api.me().then(setUsuario).catch(sair).finally(() => setCarregando(false))
  }, [sair])

  const entrar = useCallback(async (email, senha) => {
    const { token } = await api.login(email, senha)
    tokenStore.set(token)
    setUsuario(await api.me())
  }, [])

  const valor = useMemo(() => ({ usuario, carregando, entrar, sair }), [usuario, carregando, entrar, sair])
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export const paginaInicial = (papel) =>
  ({ CLIENTE: '/agendar', BARBEIRO: '/agenda', ADMIN: '/admin' })[papel] ?? '/login'
