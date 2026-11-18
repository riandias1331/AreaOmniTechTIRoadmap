import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/finance.css?inline'
import useScopedCss from '../hooks/useScopedCss.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { DEFAULT_SALARIO, FINANCE_DEFAULTS } from '../data/financeDefaults.js'

/* ---------- configuração das tabelas (slug = rota da API) ---------- */
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const MESES_LABEL = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
const FIX = [['despesa', 'Despesa'], ['valor', 'Valor', 'money'], ['status', 'Status'], ['obs', 'Obs']]
const FIX_BLANK = { despesa: '', valor: 0, status: '✅ Fixo', obs: '' }
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const sum = (rows, k) => (rows || []).reduce((s, r) => s + (Number(r[k]) || 0), 0)

const ENT = {
  'fixos-meta': { legacy: 'fixosMeta', title: 'Gastos Fixos (Metas)', icon: 'fa-bullseye', cols: FIX, blank: FIX_BLANK, total: ['valor', 'TOTAL META'] },
  'fixos-atual': { legacy: 'fixosAtual', title: 'Gastos Fixos (Atual)', icon: 'fa-check-circle', cols: FIX, blank: FIX_BLANK, total: ['valor', 'TOTAL ATUAL'] },
  'cartoes-limite': {
    legacy: 'cartoesLimite', title: 'Limite Mensal dos Cartões', icon: 'fa-credit-card',
    cols: [['cartao', 'Cartão'], ['limite', 'Limite Sugerido', 'money'], ['gasto', 'Gasto Real', 'money'], ['status', 'Status']],
    blank: { cartao: '', limite: 0, gasto: 0, status: '' }, total: ['limite', 'TOTAL CARTÕES'],
  },
  'parcelas-futuras': {
    legacy: 'parcelasFuturas', title: 'Parcelas Futuras', icon: 'fa-calendar-alt',
    cols: [['cartao', 'Cartão'], ...['jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'].map((m) => [m, cap(m) + '/26', 'money'])],
    blank: { cartao: '', jun: 0, jul: 0, ago: 0, set: 0, out: 0, nov: 0, dez: 0 }, total: ['jun', 'TOTAL MÊS (Jun)'],
  },
  investimentos: {
    legacy: 'investimentos', title: 'Plano de Investimentos (Fase 1)', icon: 'fa-chart-pie',
    cols: [['nome', 'Investimento'], ['valor', 'Valor Mensal', 'money'], ['prioridade', 'Prioridade'], ['meta', 'Meta']],
    blank: { nome: '', valor: 0, prioridade: '', meta: '' }, total: ['valor', 'TOTAL INVESTIMENTOS'],
  },
  metas: {
    legacy: 'metas', title: 'Metas Financeiras', icon: 'fa-flag-checkered',
    cols: [['nome', 'Meta'], ['valor', 'Valor', 'money'], ['concluido', 'Concluído?', 'bool']],
    blank: { nome: '', valor: 0, concluido: false },
  },
  lazer: {
    legacy: 'lazer', title: 'Lazer / Gastos Variáveis', icon: 'fa-pizza-slice',
    cols: [['categoria', 'Categoria'], ['valor', 'Valor', 'money'], ['obs', 'Observação']],
    blank: { categoria: '', valor: 0, obs: '' }, total: ['valor', 'TOTAL LAZER'],
  },
  aportes: {
    legacy: 'aportes', title: 'Aportes Mensais 2026', icon: 'fa-calendar-check',
    cols: [['investimento', 'Investimento'], ...MESES.map((m) => [m, cap(m), 'dash'])],
    blank: { investimento: '', ...Object.fromEntries(MESES.map((m) => [m, 0])) },
    computed: ['TOTAL', (r) => MESES.reduce((s, m) => s + (Number(r[m]) || 0), 0)],
  },
  dividas: {
    legacy: 'dividas', title: 'Controle de Dívidas', icon: 'fa-file-invoice',
    cols: [['item', 'Item'], ['total', 'Valor Total', 'money'], ['pago', 'Valor Pago', 'money'], ['status', 'Status'], ['obs', 'Obs']],
    blank: { item: '', total: 0, pago: 0, status: '⏳ Em aberto', obs: '' },
  },
  desejos: {
    legacy: 'desejos', title: 'Lista de Compras Desejadas', icon: 'fa-gift',
    cols: [['item', 'Item'], ['valor', 'Valor', 'money'], ['comprado', 'Comprado?', 'bool'], ['categoria', 'Categoria'], ['obs', 'Obs'], ['prioridade', 'Prioridade']],
    blank: { item: '', valor: 0, comprado: false, categoria: '', obs: '', prioridade: '' },
  },
}

const brl = (v) => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')
const fmtCell = (v, t) => (t === 'money' ? brl(v) : t === 'dash' ? (v ? brl(v) : '—') : t === 'bool' ? (v ? '✅ Sim' : '⬜ Não') : v ?? '')
const isNum = (t) => t === 'money' || t === 'dash'

/* ---------- carga inicial / migração do localStorage antigo ---------- */
function legacyFinance() {
  try {
    const raw = JSON.parse(localStorage.getItem('financas_v1'))
    if (!raw) return null
    const data = {}
    for (const [slug, e] of Object.entries(ENT)) if (Array.isArray(raw[e.legacy])) data[slug] = raw[e.legacy]
    return { salario: raw.salario ?? DEFAULT_SALARIO, data: { ...FINANCE_DEFAULTS, ...data } }
  } catch { return null }
}

async function loadFinance() {
  const b = await api.get('/finance')
  if (b.seeded) return b
  return api.put('/finance/import', legacyFinance() || { salario: DEFAULT_SALARIO, data: FINANCE_DEFAULTS })
}

/* ---------- modal genérico ---------- */
function FModal({ title, cols, values, onSave, onClose }) {
  const [v, setV] = useState(values)
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector('input')?.focus() }, [])
  const set = (k, val) => setV((o) => ({ ...o, [k]: val }))
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="modal-box" ref={ref}>
        <h3>{title}</h3>
        {cols.map(([k, l, t]) => (
          <div key={k} style={{ marginBottom: 10 }}>
            <label style={{ display: 'block', fontSize: '.85rem', fontWeight: 600, marginBottom: 4, color: 'var(--gray-600)' }}>{l}</label>
            {t === 'bool' ? (
              <input type="checkbox" style={{ transform: 'scale(1.3)' }} checked={!!v[k]} onChange={(e) => set(k, e.target.checked)} />
            ) : (
              <input className="input-inline" type={isNum(t) ? 'number' : 'text'} step={isNum(t) ? '0.01' : undefined}
                value={v[k] ?? ''} onChange={(e) => set(k, e.target.value)} />
            )}
          </div>
        ))}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={() => onSave(v)}>Salvar</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- planilha anual (persistida em fin_settings via API) ---------- */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

function plPadrao() {
  const sec = (nome, receita, linhas) => ({
    id: uid(), nome, receita,
    rows: linhas.map((n) => ({ id: uid(), nome: n, v: Array(12).fill(0) })),
  })
  return {
    params: { salario: 1600, invest: 530, cartoes: 200, lazer: 100 },
    secoes: [
      sec('RECEITA', true, ['Salário 5º dia útil', 'Salário dia 20']),
      sec('GASTOS FIXOS', false, ['Wi-Fi', 'Dentista / Saúde', 'Luz', 'Faculdade', 'Internet', 'Carro / CNH']),
      sec('CARTÕES DE CRÉDITO', false, ['Cartão Bradesco', 'Cartão Inter', 'Cartão Amazon', 'Cartão Pai']),
      sec('GASTOS VARIÁVEIS', false, ['Esportes', 'Cabelo', 'Alimentação / Lazer', 'Compras / Shopping', 'Viagens', 'Família / Outros']),
      sec('INVESTIMENTOS', false, ['Investimentos']),
    ],
  }
}

/* ---------- componente da planilha ---------- */
function Planilha({ onToast }) {
  const [PL, setPL] = useState(null)
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const timer = useRef(null)
  const latest = useRef(null) // guarda o estado mais recente pra enviar no debounce

  // carrega do backend uma única vez
  useEffect(() => {
    let alive = true
    api.get('/finance/planilha')
      .then((r) => {
        if (!alive) return
        const p = r?.planilha
        setPL(p && Array.isArray(p.secoes) ? Object.assign(plPadrao(), p) : plPadrao())
      })
      .catch(() => alive && setPL(plPadrao()))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  // mantém o ref atualizado pra o debounce enviar o estado final
  useEffect(() => { latest.current = PL }, [PL])

  const persist = (snapshot, msg) => {
    if (!snapshot) return
    api.put('/finance/planilha', { planilha: snapshot })
      .then(() => msg && onToast?.('Planilha salva!'))
      .catch((e) => onToast?.(e.message || 'Erro ao salvar planilha!', true))
  }
  const persistDebounced = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => persist(latest.current, false), 700)
  }

  const setParam = (k, v) => setPL((p) => ({ ...p, params: { ...p.params, [k]: parseFloat(v) || 0 } }))

  const setCell = (secId, rowId, m, value) => {
    setPL((p) => ({
      ...p,
      secoes: p.secoes.map((s) => s.id !== secId ? s : {
        ...s,
        rows: s.rows.map((r) => r.id !== rowId ? r : {
          ...r, v: r.v.map((old, i) => (i === m ? (parseFloat(value) || 0) : old)),
        }),
      }),
    }))
    persistDebounced()
  }

  const addRow = (secId) => setModal({
    title: 'Nova linha', cols: [['nome', 'Nome']], values: { nome: '' },
    onSave: (d) => {
      if (!d.nome.trim()) return
      setPL((p) => {
        const next = { ...p, secoes: p.secoes.map((s) => s.id !== secId ? s : { ...s, rows: [...s.rows, { id: uid(), nome: d.nome.trim(), v: Array(12).fill(0) }] }) }
        persist(next, true); return next
      })
      setModal(null)
    },
  })

  const editRow = (secId, row) => setModal({
    title: 'Renomear linha', cols: [['nome', 'Nome']], values: row,
    onSave: (d) => {
      setPL((p) => {
        const next = { ...p, secoes: p.secoes.map((s) => s.id !== secId ? s : { ...s, rows: s.rows.map((r) => r.id !== row.id ? r : { ...r, nome: d.nome.trim() || r.nome }) }) }
        persist(next, true); return next
      })
      setModal(null)
    },
  })

  const delRow = (secId, row) => {
    if (!confirm(`Excluir a linha "${row.nome}"?`)) return
    setPL((p) => {
      const next = { ...p, secoes: p.secoes.map((s) => s.id !== secId ? s : { ...s, rows: s.rows.filter((r) => r.id !== row.id) }) }
      persist(next, true); return next
    })
  }

  const editSec = (sec) => setModal({
    title: 'Editar categoria', cols: [['nome', 'Nome'], ['receita', 'É receita? (senão, conta como gasto)', 'bool']], values: sec,
    onSave: (d) => {
      setPL((p) => {
        const next = { ...p, secoes: p.secoes.map((s) => s.id !== sec.id ? s : { ...s, nome: d.nome.trim() || s.nome, receita: !!d.receita }) }
        persist(next, true); return next
      })
      setModal(null)
    },
  })

  const delSec = (sec) => {
    if (!confirm(`Excluir a categoria "${sec.nome}" e todas as suas linhas?`)) return
    setPL((p) => {
      const next = { ...p, secoes: p.secoes.filter((s) => s.id !== sec.id) }
      persist(next, true); return next
    })
  }

  const addSec = () => setModal({
    title: 'Nova categoria', cols: [['nome', 'Nome da categoria'], ['receita', 'É receita? (senão, conta como gasto)', 'bool']],
    values: { nome: '', receita: false },
    onSave: (d) => {
      if (!d.nome.trim()) return
      setPL((p) => {
        const next = { ...p, secoes: [...p.secoes, { id: uid(), nome: d.nome.trim().toUpperCase(), receita: !!d.receita, rows: [] }] }
        persist(next, true); return next
      })
      setModal(null)
    },
  })

  const resetPL = () => {
    if (!confirm('Resetar a planilha? Todos os valores serão apagados e ela voltará zerada.')) return
    const fresh = plPadrao()
    setPL(fresh)
    persist(fresh, 'Planilha resetada.')
  }

  // carregando
  if (loading || !PL) {
    return (
      <div className="card" id="sec-planilha">
        <div className="card-header">
          <h2><i className="fas fa-table" /> Controle Financeiro 2026 (Planilha)</h2>
        </div>
        <p className="text-muted">Carregando planilha…</p>
      </div>
    )
  }

  // cálculos
  const rec = Array(12).fill(0)
  const gas = Array(12).fill(0)
  const secTot = PL.secoes.map((s) => {
    const ms = Array(12).fill(0)
    s.rows.forEach((r) => r.v.forEach((v, m) => { ms[m] += v || 0 }))
    ms.forEach((v, m) => { (s.receita ? rec : gas)[m] += v })
    return { id: s.id, ms, total: ms.reduce((a, b) => a + b, 0) }
  })
  const saldo = rec.map((r, m) => r - gas[m])
  const R = rec.reduce((a, b) => a + b, 0)
  const G = gas.reduce((a, b) => a + b, 0)
  const rowTotal = (r) => r.v.reduce((a, b) => a + (b || 0), 0)

  return (
    <div className="card" id="sec-planilha">
      <div className="card-header">
        <h2><i className="fas fa-table" /> Controle Financeiro 2026 (Planilha)</h2>
        <div className="input-group">
          <button className="btn btn-success btn-sm" onClick={addSec}><i className="fas fa-plus" /> Nova categoria</button>
          <button className="btn btn-danger btn-sm" onClick={resetPL} title="Zerar a planilha"><i className="fas fa-undo" /> Resetar planilha</button>
        </div>
      </div>

      <div className="pl-params">
        {[['salario', 'Salário base'], ['invest', 'Meta investimentos/mês'], ['cartoes', 'Limite cartões/mês'], ['lazer', 'Lazer máx/mês']].map(([k, l]) => (
          <label key={k}>{l}
            <input type="number" step="0.01" className="input-inline" value={PL.params[k]}
              onChange={(e) => { setParam(k, e.target.value); persistDebounced() }} />
          </label>
        ))}
      </div>
      <p className="text-muted" style={{ marginBottom: 10 }}>
        Clique em qualquer valor para editar. Use ➕ para adicionar linha, ✏️ para renomear e 🗑️ para excluir. Tudo é salvo automaticamente.
      </p>

      <div className="pl-wrap">
        <table id="tblPlanilha">
          <thead>
            <tr>
              <th className="c1">Categoria</th>
              {MESES_LABEL.map((m) => <th key={m}>{m}</th>)}
              <th>TOTAL</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {PL.secoes.map((s) => (
              <SecRows key={s.id} sec={s} secTot={secTot.find((x) => x.id === s.id)}
                onAddRow={() => addRow(s.id)} onEditSec={() => editSec(s)} onDelSec={() => delSec(s)}
                onEditRow={(r) => editRow(s.id, r)} onDelRow={(r) => delRow(s.id, r)}
                onCell={(rowId, m, v) => setCell(s.id, rowId, m, v)} rowTotal={rowTotal} />
            ))}
            <tr className="pl-grand">
              <td className="c1">TOTAL RECEITA</td>
              {rec.map((v, m) => <td key={m} className="pl-num">{brl(v)}</td>)}
              <td className="pl-num">{brl(R)}</td><td />
            </tr>
            <tr className="pl-grand">
              <td className="c1">TOTAL GASTOS</td>
              {gas.map((v, m) => <td key={m} className="pl-num">{brl(v)}</td>)}
              <td className="pl-num">{brl(G)}</td><td />
            </tr>
            <tr className="pl-saldo">
              <td className="c1">SALDO (Receita − Gastos)</td>
              {saldo.map((v, m) => <td key={m} className={`pl-num ${v < 0 ? 'neg' : v > 0 ? 'pos' : ''}`}>{brl(v)}</td>)}
              <td className={`pl-num ${(R - G) < 0 ? 'neg' : (R - G) > 0 ? 'pos' : ''}`}>{brl(R - G)}</td><td />
            </tr>
          </tbody>
        </table>
      </div>

      {modal && <FModal {...modal} onClose={() => setModal(null)} />}
    </div>
  )
}

function SecRows({ sec, secTot, onAddRow, onEditSec, onDelSec, onEditRow, onDelRow, onCell, rowTotal }) {
  return (
    <>
      <tr className="pl-sec">
        <td className="c1" colSpan={15}>
          ▸ {sec.nome}
          <button className="btn-icon" title="Adicionar linha" onClick={onAddRow}><i className="fas fa-plus" /></button>
          <button className="btn-icon" title="Editar categoria" onClick={onEditSec}><i className="fas fa-pen" /></button>
          <button className="btn-icon" title="Excluir categoria" onClick={onDelSec}><i className="fas fa-trash" /></button>
        </td>
      </tr>
      {sec.rows.map((r) => (
        <tr key={r.id}>
          <td className="c1">{r.nome}</td>
          {r.v.map((v, m) => (
            <td key={m}>
              <input className="pl-cell" type="number" step="0.01" placeholder="0"
                value={v || ''} onChange={(e) => onCell(r.id, m, e.target.value)} />
            </td>
          ))}
          <td className="pl-num">{brl(rowTotal(r))}</td>
          <td style={{ whiteSpace: 'nowrap' }}>
            <button className="btn-icon" title="Renomear" onClick={() => onEditRow(r)}><i className="fas fa-pen" /></button>
            <button className="btn-icon danger" title="Excluir" onClick={() => onDelRow(r)}><i className="fas fa-trash" /></button>
          </td>
        </tr>
      ))}
      <tr className="pl-tot">
        <td className="c1">TOTAL {sec.nome}</td>
        {secTot.ms.map((v, m) => <td key={m} className="pl-num">{brl(v)}</td>)}
        <td className="pl-num">{brl(secTot.total)}</td><td />
      </tr>
    </>
  )
}

/* ---------- página ---------- */
function FinanceView({ initial }) {
  const [data, setData] = useState(initial.data)
  const [salario, setSalario] = useState(initial.salario)
  const [salInput, setSalInput] = useState(String(initial.salario))
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const showToast = (msg, error = false) => setToast({ msg, error })

  const run = async (fn, ok = 'Salvo!') => {
    try { await fn(); showToast(ok) } catch (e) { showToast(e.message || 'Erro ao salvar', true) }
  }
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const add = (slug, vals) => run(async () => {
    const row = await api.post('/finance/' + slug, vals)
    setData((d) => ({ ...d, [slug]: [...d[slug], row] }))
  })
  const edit = (slug, id, vals) => run(async () => {
    const row = await api.put(`/finance/${slug}/${id}`, vals)
    setData((d) => ({ ...d, [slug]: d[slug].map((r) => (r.id === id ? row : r)) }))
  })
  const del = (slug, id) => run(async () => {
    await api.del(`/finance/${slug}/${id}`)
    setData((d) => ({ ...d, [slug]: d[slug].filter((r) => r.id !== id) }))
  }, 'Excluído')

  const openForm = (slug, row) => {
    const e = ENT[slug]
    setModal({
      title: (row ? 'Editar ' : 'Novo ') + e.title,
      cols: e.cols,
      values: row || e.blank,
      onSave: (v) => {
        const body = {}
        for (const [k, , t] of e.cols) body[k] = isNum(t) ? parseFloat(v[k]) || 0 : v[k]
        setModal(null)
        row ? edit(slug, row.id, body) : add(slug, body)
      },
    })
  }

  const saveSalario = () => {
    const n = parseFloat(salInput)
    if (isNaN(n) || n < 0) return showToast('Salário inválido!', true)
    run(async () => { await api.put('/finance/salario', { salario: n }); setSalario(n) })
  }
  const reset = () => {
    if (!confirm('Tem certeza? Todos os dados serão apagados e os valores padrão restaurados.')) return
    run(async () => {
      const b = await api.put('/finance/import', { salario: DEFAULT_SALARIO, data: FINANCE_DEFAULTS })
      setData(b.data); setSalario(b.salario); setSalInput(String(b.salario))
    }, 'Dados resetados.')
  }

  const entity = (slug) => {
    const e = ENT[slug], rows = data[slug] || []
    const ncols = e.cols.length + (e.computed ? 1 : 0) + 1
    return (
      <div className="card">
        <div className="card-header">
          <h2><i className={`fas ${e.icon}`} /> {e.title}</h2>
          <button className="btn btn-success btn-sm" onClick={() => openForm(slug)}><i className="fas fa-plus" /> Adicionar</button>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                {e.cols.map(([k, l]) => <th key={k}>{l}</th>)}
                {e.computed && <th>{e.computed[0]}</th>}
                <th style={{ width: 70 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {!rows.length && <tr><td className="empty-row" colSpan={ncols}>Nenhum registro. Clique em "Adicionar" para começar.</td></tr>}
              {rows.map((r) => (
                <tr key={r.id}>
                  {e.cols.map(([k, , t]) => <td key={k} className={isNum(t) ? 'valor' : undefined}>{fmtCell(r[k], t)}</td>)}
                  {e.computed && <td className="valor" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{brl(e.computed[1](r))}</td>}
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn-icon" title="Editar" onClick={() => openForm(slug, r)}><i className="fas fa-pen" /></button>
                    <button className="btn-icon danger" title="Excluir" onClick={() => confirm('Excluir este item?') && del(slug, r.id)}><i className="fas fa-trash" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {e.total && <div className="total-line">{e.total[1]}: <span>{brl(sum(rows, e.total[0]))}</span></div>}
      </div>
    )
  }

  const fixoMeta = sum(data['fixos-meta'], 'valor')
  const fixoAtual = sum(data['fixos-atual'], 'valor')
  const CARTOES_META = 200
  const investir = salario - fixoAtual - CARTOES_META

  return (
    <div className="container">
      <header className="site-header">
        <div className="header-inner">
          <div className="header-brand">
            <i className="fas fa-coins" />
            <div><h1>Economia &amp; Investimentos</h1><p>Educação financeira · Controle mensal</p></div>
          </div>
          <nav className="header-nav">
            <Link to="/"><i className="fas fa-home" /> Home</Link>
            {[['sec-controle', 'fa-wallet', 'Controle'], ['sec-planilha', 'fa-table', 'Planilha 2026'], ['sec-fixos', 'fa-bullseye', 'Fixos'],
              ['sec-cartoes', 'fa-credit-card', 'Cartões'], ['sec-investimentos', 'fa-chart-pie', 'Investimentos'], ['sec-desejos', 'fa-gift', 'Desejos']].map(([id, ic, l]) => (
              <a key={id} onClick={() => go(id)}><i className={`fas ${ic}`} /> {l}</a>
            ))}
          </nav>
        </div>
      </header>

      <div className="card" id="sec-controle">
        <div className="card-header">
          <h2><i className="fas fa-wallet" /> Controle Financeiro Mensal</h2>
          <div className="input-group">
            <label>Salário:</label>
            <input type="number" className="input-inline" style={{ width: 130 }} step="0.01" value={salInput} onChange={(e) => setSalInput(e.target.value)} />
            <button className="btn btn-primary btn-sm" onClick={saveSalario}><i className="fas fa-sync-alt" /> Atualizar</button>
            <button className="btn btn-danger btn-sm" onClick={reset} title="Apagar todos os dados e restaurar o padrão"><i className="fas fa-undo" /> Resetar dados</button>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <div className="mini-stat"><span>💰 Salário base</span> <strong>{brl(salario)}</strong></div>
            <div className="mini-stat"><span>📋 Total Fixo (meta)</span> <strong>{brl(fixoMeta)}</strong></div>
            <div className="mini-stat"><span>📋 Total Fixo (atual)</span> <strong>{brl(fixoAtual)}</strong></div>
            <div className="mini-stat"><span>💳 Limite cartões (meta)</span> <strong>{brl(CARTOES_META)}</strong></div>
          </div>
          <div>
            <div className="mini-stat"><span>📊 Distribuição do saldo</span> <span><strong>{brl(Math.max(0, investir))}</strong> → investir</span></div>
            <div className="mini-stat"><span>🍕 Lazer máximo recomendado</span> <strong>R$ 100,00</strong></div>
            <div className="mini-stat"><span>✅ Saldo após fixos + cartões</span>
              <strong style={{ color: investir >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>{brl(investir)}</strong></div>
          </div>
        </div>
      </div>

      {/* ====== PLANILHA ANUAL 2026 ====== */}
      <Planilha onToast={showToast} />

      <div className="grid-2" id="sec-fixos">{entity("fixos-meta")}{entity("fixos-atual")}</div>
      <div className="grid-2" id="sec-cartoes">{entity("cartoes-limite")}{entity("parcelas-futuras")}</div>
      <div className="grid-2" id="sec-investimentos">{entity("investimentos")}{entity("metas")}</div>
      {entity("lazer")}
      {entity("aportes")}
      <div className="grid-2" id="sec-desejos">{entity("dividas")}{entity("desejos")}</div>

      {modal && <FModal {...modal} onClose={() => setModal(null)} />}
      <div className={`toast${toast ? ' show' : ''}${toast?.error ? ' error' : ''}`}>
        <i className={`fas ${toast?.error ? 'fa-exclamation-circle' : 'fa-check-circle'}`} /> <span>{toast?.msg}</span>
      </div>
    </div>
  )
}

export default function Finance() {
  useScopedCss(css)
  usePageMeta('Economia · Educação Financeira · Investimentos', '💰')
  return <Gate load={loadFinance}>{(d) => <FinanceView initial={d} />}</Gate>
}