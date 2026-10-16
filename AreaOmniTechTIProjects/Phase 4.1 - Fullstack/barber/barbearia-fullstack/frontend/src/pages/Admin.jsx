import { useCallback, useEffect, useState } from 'react'
import { api, mensagemDeErro } from '../api.js'
import Alert from '../components/Alert.jsx'
import ListaAgendamentos from '../components/ListaAgendamentos.jsx'
import { moeda } from '../format.js'

export default function Admin() {
  const [aba, setAba] = useState('agenda')
  const [barbeiros, setBarbeiros] = useState([])

  const carregarBarbeiros = useCallback(() => api.barbeiros().then(setBarbeiros).catch(() => {}), [])
  useEffect(() => { carregarBarbeiros() }, [carregarBarbeiros])

  return (
    <>
      <h1>Administração</h1>
      <div className="abas" role="tablist">
        {[['agenda', 'Agenda'], ['servicos', 'Serviços'], ['barbeiros', 'Barbeiros']].map(([id, rotulo]) => (
          <button key={id} role="tab" aria-selected={aba === id} className="aba" onClick={() => setAba(id)}>{rotulo}</button>
        ))}
      </div>
      {aba === 'agenda' && <ListaAgendamentos papel="ADMIN" barbeiros={barbeiros} />}
      {aba === 'servicos' && <ServicosAdmin />}
      {aba === 'barbeiros' && <BarbeirosAdmin barbeiros={barbeiros} aoAlterar={carregarBarbeiros} />}
    </>
  )
}

const servicoVazio = { id: null, nome: '', descricao: '', duracaoMinutos: 30, preco: '' }

function ServicosAdmin() {
  const [servicos, setServicos] = useState([])
  const [form, setForm] = useState(servicoVazio)
  const [erro, setErro] = useState('')
  const carregar = useCallback(() => api.servicos().then(setServicos).catch((e) => setErro(mensagemDeErro(e))), [])
  useEffect(() => { carregar() }, [carregar])

  const alterar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value })

  async function salvar(e) {
    e.preventDefault()
    setErro('')
    const corpo = {
      nome: form.nome,
      descricao: form.descricao || null,
      duracaoMinutos: Number(form.duracaoMinutos),
      preco: Number(form.preco),
    }
    try {
      if (form.id) await api.atualizarServico(form.id, corpo)
      else await api.criarServico(corpo)
      setForm(servicoVazio)
      carregar()
    } catch (err) {
      setErro(mensagemDeErro(err))
    }
  }

  async function desativar(s) {
    if (!window.confirm(`Desativar o serviço "${s.nome}"?`)) return
    try { await api.desativarServico(s.id); carregar() } catch (err) { setErro(mensagemDeErro(err)) }
  }

  return (
    <>
      <Alert>{erro}</Alert>
      <section className="cartao">
        <h2>{form.id ? 'Editar serviço' : 'Novo serviço'}</h2>
        <form onSubmit={salvar} className="grade-form">
          <label>Nome<input value={form.nome} onChange={alterar('nome')} required maxLength={100} /></label>
          <label>Duração (min)<input type="number" min={5} max={480} step={5} value={form.duracaoMinutos} onChange={alterar('duracaoMinutos')} required /></label>
          <label>Preço (R$)<input type="number" min={0.01} step="0.01" value={form.preco} onChange={alterar('preco')} required /></label>
          <label className="largo">Descrição<input value={form.descricao ?? ''} onChange={alterar('descricao')} maxLength={500} /></label>
          <div className="linha-botoes">
            <button className="btn">{form.id ? 'Salvar alterações' : 'Adicionar serviço'}</button>
            {form.id && <button type="button" className="btn btn-fantasma" onClick={() => setForm(servicoVazio)}>Cancelar edição</button>}
          </div>
        </form>
      </section>

      <div className="tabela-rolagem">
        <table>
          <thead><tr><th>Serviço</th><th>Duração</th><th>Preço</th><th><span className="sr-only">Ações</span></th></tr></thead>
          <tbody>
            {servicos.map((s) => (
              <tr key={s.id}>
                <td>{s.nome}{s.descricao && <small className="obs">{s.descricao}</small>}</td>
                <td>{s.duracaoMinutos} min</td>
                <td>{moeda(s.preco)}</td>
                <td className="acoes">
                  <button className="btn btn-pequeno" onClick={() => setForm({ ...s, descricao: s.descricao ?? '' })}>Editar</button>
                  <button className="btn btn-pequeno btn-perigo" onClick={() => desativar(s)}>Desativar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

const barbeiroVazio = { nome: '', email: '', senha: '', telefone: '' }

function BarbeirosAdmin({ barbeiros, aoAlterar }) {
  const [form, setForm] = useState(barbeiroVazio)
  const [erro, setErro] = useState('')
  const alterar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value })

  async function criar(e) {
    e.preventDefault()
    setErro('')
    try {
      await api.criarBarbeiro({ ...form, telefone: form.telefone || null })
      setForm(barbeiroVazio)
      aoAlterar()
    } catch (err) {
      setErro(mensagemDeErro(err))
    }
  }

  async function desativar(b) {
    if (!window.confirm(`Desativar o barbeiro "${b.nome}"? Ele deixa de aparecer para novos agendamentos.`)) return
    try { await api.desativarBarbeiro(b.id); aoAlterar() } catch (err) { setErro(mensagemDeErro(err)) }
  }

  return (
    <>
      <Alert>{erro}</Alert>
      <section className="cartao">
        <h2>Novo barbeiro</h2>
        <form onSubmit={criar} className="grade-form">
          <label>Nome<input value={form.nome} onChange={alterar('nome')} required maxLength={120} /></label>
          <label>E-mail<input type="email" value={form.email} onChange={alterar('email')} required /></label>
          <label>Senha inicial<input type="password" value={form.senha} onChange={alterar('senha')} required minLength={8} maxLength={72} autoComplete="new-password" /></label>
          <label>Telefone<input value={form.telefone} onChange={alterar('telefone')} /></label>
          <div className="linha-botoes"><button className="btn">Adicionar barbeiro</button></div>
        </form>
      </section>

      <div className="tabela-rolagem">
        <table>
          <thead><tr><th>Nome</th><th>E-mail</th><th><span className="sr-only">Ações</span></th></tr></thead>
          <tbody>
            {barbeiros.map((b) => (
              <tr key={b.id}>
                <td>{b.nome}</td>
                <td>{b.email}</td>
                <td className="acoes"><button className="btn btn-pequeno btn-perigo" onClick={() => desativar(b)}>Desativar</button></td>
              </tr>
            ))}
            {barbeiros.length === 0 && <tr><td colSpan={3} className="vazio">Nenhum barbeiro cadastrado.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
