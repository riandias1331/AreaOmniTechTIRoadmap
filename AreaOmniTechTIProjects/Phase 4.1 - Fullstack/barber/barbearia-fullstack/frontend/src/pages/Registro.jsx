import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api, mensagemDeErro } from '../api.js'
import { useAuth } from '../auth.jsx'
import Alert from '../components/Alert.jsx'

export default function Registro() {
  const { entrar } = useAuth()
  const [form, setForm] = useState({ nome: '', email: '', senha: '', telefone: '' })
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const alterar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await api.registro({ ...form, telefone: form.telefone || null })
      await entrar(form.email, form.senha) // já entra logado após o cadastro
    } catch (err) {
      setErro(mensagemDeErro(err))
      setEnviando(false)
    }
  }

  return (
    <section className="cartao estreito">
      <h1>Criar conta</h1>
      <Alert>{erro}</Alert>
      <form onSubmit={enviar}>
        <label>Nome
          <input value={form.nome} onChange={alterar('nome')} required maxLength={120} autoComplete="name" />
        </label>
        <label>E-mail
          <input type="email" value={form.email} onChange={alterar('email')} required autoComplete="email" />
        </label>
        <label>Telefone (opcional)
          <input value={form.telefone} onChange={alterar('telefone')} placeholder="(31) 99999-9999" autoComplete="tel" />
        </label>
        <label>Senha (mín. 8 caracteres)
          <input type="password" value={form.senha} onChange={alterar('senha')} required minLength={8} maxLength={72} autoComplete="new-password" />
        </label>
        <button className="btn" disabled={enviando}>{enviando ? 'Criando…' : 'Criar conta'}</button>
      </form>
      <p className="rodape-form">Já tem conta? <Link to="/login">Entrar</Link></p>
    </section>
  )
}
