import { useCallback, useEffect, useState } from 'react'
import { api, mensagemDeErro } from '../api.js'
import { dataHora, dataISO, moeda, rotuloStatus } from '../format.js'
import Alert from './Alert.jsx'

const TAMANHO_PAGINA = 10

/**
 * Lista paginada de agendamentos, reaproveitada pelas telas de cliente, barbeiro e admin.
 * O backend já restringe o que cada papel pode ver; aqui só mudam colunas e ações.
 */
export default function ListaAgendamentos({ papel, barbeiros = [] }) {
  const [filtros, setFiltros] = useState({ de: dataISO(0), ate: dataISO(30), status: '', barbeiroId: '' })
  const [pagina, setPagina] = useState(0)
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState('')
  const [versao, setVersao] = useState(0)

  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  useEffect(() => {
    let cancelado = false
    api.listarAgendamentos({ ...filtros, page: pagina, size: TAMANHO_PAGINA })
      .then((r) => { if (!cancelado) { setDados(r); setErro('') } })
      .catch((e) => { if (!cancelado) setErro(mensagemDeErro(e)) })
    return () => { cancelado = true }
  }, [filtros, pagina, versao])

  function alterarFiltro(campo) {
    return (e) => { setPagina(0); setFiltros({ ...filtros, [campo]: e.target.value }) }
  }

  async function executar(acao, confirmacao) {
    if (confirmacao && !window.confirm(confirmacao)) return
    try {
      await acao()
      setErro('')
      recarregar()
    } catch (e) {
      setErro(mensagemDeErro(e))
    }
  }

  const itens = dados?.content ?? []
  const totalPaginas = dados?.page?.totalPages ?? 1
  const podeGerenciarStatus = papel !== 'CLIENTE'

  return (
    <>
      <div className="filtros">
        <label>De<input type="date" value={filtros.de} onChange={alterarFiltro('de')} /></label>
        <label>Até<input type="date" value={filtros.ate} onChange={alterarFiltro('ate')} /></label>
        <label>Status
          <select value={filtros.status} onChange={alterarFiltro('status')}>
            <option value="">Todos</option>
            {Object.entries(rotuloStatus).map(([valor, rotulo]) => <option key={valor} value={valor}>{rotulo}</option>)}
          </select>
        </label>
        {papel === 'ADMIN' && (
          <label>Barbeiro
            <select value={filtros.barbeiroId} onChange={alterarFiltro('barbeiroId')}>
              <option value="">Todos</option>
              {barbeiros.map((b) => <option key={b.id} value={b.id}>{b.nome}</option>)}
            </select>
          </label>
        )}
      </div>

      <Alert>{erro}</Alert>
      {dados === null && !erro && <p className="carregando">Carregando…</p>}
      {dados && itens.length === 0 && <p className="vazio">Nenhum agendamento neste período.</p>}

      {itens.length > 0 && (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Quando</th>
                {papel !== 'CLIENTE' && <th>Cliente</th>}
                {papel !== 'BARBEIRO' && <th>Barbeiro</th>}
                <th>Serviço</th>
                <th>Valor</th>
                <th>Status</th>
                <th><span className="sr-only">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              {itens.map((a) => (
                <tr key={a.id}>
                  <td>{dataHora(a.inicio)}</td>
                  {papel !== 'CLIENTE' && <td>{a.clienteNome}</td>}
                  {papel !== 'BARBEIRO' && <td>{a.barbeiroNome}</td>}
                  <td>{a.servicoNome}{a.observacao && <small className="obs">{a.observacao}</small>}</td>
                  <td>{moeda(a.preco)}</td>
                  <td><span className={`selo selo-${a.status.toLowerCase()}`}>{rotuloStatus[a.status]}</span></td>
                  <td className="acoes">
                    {podeGerenciarStatus && a.status === 'AGENDADO' && (
                      <button className="btn btn-pequeno" onClick={() => executar(() => api.atualizarStatus(a.id, 'CONFIRMADO'))}>Confirmar</button>
                    )}
                    {podeGerenciarStatus && a.status === 'CONFIRMADO' && (
                      <button className="btn btn-pequeno" onClick={() => executar(() => api.atualizarStatus(a.id, 'CONCLUIDO'))}>Concluir</button>
                    )}
                    {(a.status === 'AGENDADO' || a.status === 'CONFIRMADO') && (
                      <button className="btn btn-pequeno btn-perigo"
                        onClick={() => executar(() => api.cancelarAgendamento(a.id), 'Cancelar este agendamento?')}>
                        Cancelar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPaginas > 1 && (
        <div className="paginacao">
          <button className="btn btn-fantasma" disabled={pagina === 0} onClick={() => setPagina(pagina - 1)}>← Anterior</button>
          <span>Página {pagina + 1} de {totalPaginas}</span>
          <button className="btn btn-fantasma" disabled={pagina + 1 >= totalPaginas} onClick={() => setPagina(pagina + 1)}>Próxima →</button>
        </div>
      )}
    </>
  )
}
