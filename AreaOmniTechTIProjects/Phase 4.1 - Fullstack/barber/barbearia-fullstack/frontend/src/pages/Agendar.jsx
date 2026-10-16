import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, mensagemDeErro } from '../api.js'
import Alert from '../components/Alert.jsx'
import { dataISO, hora, moeda } from '../format.js'

export default function Agendar() {
  const [servicos, setServicos] = useState([])
  const [barbeiros, setBarbeiros] = useState([])
  const [servicoId, setServicoId] = useState(null)
  const [barbeiroId, setBarbeiroId] = useState(null)
  const [data, setData] = useState(dataISO(1))
  const [horarios, setHorarios] = useState(null) // null = carregando/sem busca
  const [horaEscolhida, setHoraEscolhida] = useState(null)
  const [observacao, setObservacao] = useState('')
  const [versao, setVersao] = useState(0) // incrementar força a recarga dos horários
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState(false)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    Promise.all([api.servicos(), api.barbeiros()])
      .then(([s, b]) => { setServicos(s); setBarbeiros(b) })
      .catch((e) => setErro(mensagemDeErro(e)))
  }, [])

  // Busca os horários livres sempre que serviço, barbeiro ou data mudam.
  useEffect(() => {
    if (!servicoId || !barbeiroId || !data) return
    let cancelado = false
    setHorarios(null)
    setHoraEscolhida(null)
    api.disponibilidade({ barbeiroId, servicoId, data })
      .then((r) => { if (!cancelado) setHorarios(r.horarios) })
      .catch((e) => { if (!cancelado) setErro(mensagemDeErro(e)) })
    return () => { cancelado = true }
  }, [servicoId, barbeiroId, data, versao])

  const servico = servicos.find((s) => s.id === servicoId)
  const barbeiro = barbeiros.find((b) => b.id === barbeiroId)

  async function confirmar() {
    setErro('')
    setSucesso(false)
    setEnviando(true)
    try {
      await api.criarAgendamento({
        barbeiroId, servicoId, inicio: `${data}T${horaEscolhida}`, observacao: observacao || null,
      })
      setSucesso(true)
      setObservacao('')
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setEnviando(false)
      setVersao((v) => v + 1) // atualiza a lista (alguém pode ter pegado o horário)
    }
  }

  return (
    <>
      <h1>Agendar horário</h1>
      <Alert>{erro}</Alert>
      {sucesso && (
        <Alert tipo="sucesso">
          Horário agendado! <Link to="/meus-agendamentos">Ver meus horários</Link>
        </Alert>
      )}

      <section className="cartao">
        <h2>1. Serviço</h2>
        <div className="opcoes">
          {servicos.map((s) => (
            <button key={s.id} type="button" className="opcao" aria-pressed={servicoId === s.id}
              onClick={() => setServicoId(s.id)}>
              <strong>{s.nome}</strong>
              <span>{s.duracaoMinutos} min · {moeda(s.preco)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="cartao">
        <h2>2. Barbeiro</h2>
        {barbeiros.length === 0 && <p className="vazio">Nenhum barbeiro disponível no momento.</p>}
        <div className="opcoes">
          {barbeiros.map((b) => (
            <button key={b.id} type="button" className="opcao" aria-pressed={barbeiroId === b.id}
              onClick={() => setBarbeiroId(b.id)}>
              <strong>{b.nome}</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="cartao">
        <h2>3. Data e horário</h2>
        <label className="campo-data">Data
          <input type="date" value={data} min={dataISO(0)} max={dataISO(60)} onChange={(e) => setData(e.target.value)} />
        </label>

        {!servicoId || !barbeiroId ? (
          <p className="vazio">Escolha o serviço e o barbeiro para ver os horários.</p>
        ) : horarios === null ? (
          <p className="carregando">Buscando horários…</p>
        ) : horarios.length === 0 ? (
          <p className="vazio">Sem horários livres nesta data. Tente outro dia.</p>
        ) : (
          <div className="horarios">
            {horarios.map((h) => (
              <button key={h} type="button" className="horario" aria-pressed={horaEscolhida === h}
                onClick={() => setHoraEscolhida(h)}>
                {hora(h)}
              </button>
            ))}
          </div>
        )}
      </section>

      {horaEscolhida && (
        <section className="cartao destaque">
          <h2>Confirmar</h2>
          <p>
            <strong>{servico?.nome}</strong> com <strong>{barbeiro?.nome}</strong><br />
            {new Date(`${data}T00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
            {' '}às {hora(horaEscolhida)} · {servico && moeda(servico.preco)}
          </p>
          <label>Observação (opcional)
            <input value={observacao} onChange={(e) => setObservacao(e.target.value)} maxLength={300}
              placeholder="Ex.: degradê baixo" />
          </label>
          <button className="btn" onClick={confirmar} disabled={enviando}>
            {enviando ? 'Agendando…' : 'Confirmar agendamento'}
          </button>
        </section>
      )}
    </>
  )
}
