import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mensagemDeErro } from '../api.js'
import { useAuth } from '../auth.jsx'
import Alert from '../components/Alert.jsx'

export default function Login() {
  const { entrar } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await entrar(email, senha) // o PublicOnly redireciona ao detectar o usuário logado
    } catch (err) {
      setErro(mensagemDeErro(err))
      setEnviando(false)
    }
  }

  return (
    <section className="cartao estreito">
      <h1>Entrar</h1>
      <Alert>{erro}</Alert>
      <form onSubmit={enviar}>
        <label>E-mail
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label>Senha
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required autoComplete="current-password" />
        </label>
        <button className="btn" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <p className="rodape-form">Ainda não tem conta? <Link to="/registro">Cadastre-se</Link></p>
    </section>
  )
}
