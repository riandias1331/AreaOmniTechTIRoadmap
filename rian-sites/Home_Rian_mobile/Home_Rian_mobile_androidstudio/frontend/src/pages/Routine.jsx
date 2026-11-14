import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import css from '../styles/routine.css?inline'
import useScopedCss from '../hooks/useScopedCss.js'
import usePageMeta from '../hooks/usePageMeta.js'
import useAutosave from '../hooks/useAutosave.js'
import Gate from '../components/Gate.jsx'
import SaveBadge from '../components/SaveBadge.jsx'
import { api } from '../api/client.js'
import { DEF, Q } from '../data/routineDefaults.js'

const EMPTY = { L: {}, k: {}, h: {}, rev: {}, n: '', d21: [], th: '' }

/* ---------- carga: servidor > localStorage antigo > vazio ---------- */
async function loadRoutine() {
  const r = await api.get('/routine')
  if (r) return { ...EMPTY, ...r }
  let init = EMPTY
  try { init = { ...EMPTY, ...JSON.parse(localStorage.getItem('rian-painel-v6')) } } catch { /* sem legado */ }
  await api.put('/routine', init)
  return init
}

/* ---------- helpers de domínio ---------- */
const p2 = (n) => String(n).padStart(2, '0')
const dk = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
function per(sc) {
  const d = new Date()
  if (sc === 'd') return dk(d)
  if (sc === 'm') return dk(d).slice(0, 7)
  if (sc === 'w') { d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return 'w' + dk(d) }
  return 'p'
}
const getL = (S, k) => S.L[k] || DEF[k].d.map((s, i) => ({ id: k + i, c: s.split('|') }))
const ckd = (S, k, id) => !!S.k[per(DEF[k].sc) + ':' + id]
function streak(S) {
  const d = new Date(); let n = 0
  if ((S.h[dk(d)] || 0) < 80) d.setDate(d.getDate() - 1)
  while ((S.h[dk(d)] || 0) >= 80) { n++; d.setDate(d.getDate() - 1) }
  return `🔥 ${n} ${n === 1 ? 'dia' : 'dias'} seguidos com 80%+`
}

/* ---------- modal ---------- */
function RModal({ m, onClose }) {
  const [v, setV] = useState(m.vals || [])
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector('input,textarea')?.focus() }, [])
  const ok = () => { onClose(); m.cb(v) }
  const set = (i, val) => setV((o) => { const n = [...o]; n[i] = val; return n })
  return (
    <div className="mo" onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); if (e.key === 'Enter' && e.target.tagName === 'INPUT') ok() }}>
      <div className="md" ref={ref}>
        <h3>{m.title}</h3>
        {m.msg && <p className="mu sm">{m.msg}</p>}
        {m.labels.map((l, i) => l[0] === '#'
          ? <label key={i}>{l.slice(1)}<textarea rows={8} value={v[i] || ''} onChange={(e) => set(i, e.target.value)} /></label>
          : <label key={i}>{l}<input value={v[i] || ''} onChange={(e) => set(i, e.target.value)} /></label>)}
        <div className="rowc">
          <button className="bt" onClick={onClose}>Cancelar</button>
          <button className="bt pri" onClick={ok}>{m.ok || 'Salvar'}</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- página ---------- */
const PG = [['hoje', '🏠', 'Hoje'], ['habitos', '🛡️', 'Hábitos'], ['rotinas', '🕐', 'Rotinas'], ['plano', '🗓️', 'Planejamento'],
  ['treino', '💪', 'Treino e estudos'], ['foco', '🎯', 'Foco'], ['revisao', '📊', 'Revisão']]

function RoutineView({ initial }) {
  const [S, setS] = useState(initial)
  const status = useAutosave(S, (v) => api.put('/routine', v))
  const { tab } = useParams()
  const cur = PG.find((x) => x[0] === tab)?.[0] || 'hoje'
  const [rt, setRt] = useState(null)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)
  const [ov, setOv] = useState(null)
  const drag = useRef(null)

  /* timer (continua rodando ao trocar de aba) */
  const [dur, setDur] = useState(1500)
  const [left, setLeft] = useState(1500)
  const [run, setRun] = useState(false)
  const endRef = useRef(0)

  const flash = (msg, undo) => setToast({ msg, undo, id: Date.now() })
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), toast.undo ? 5000 : 2600)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    if (!run) return
    endRef.current = Date.now() + left * 1000
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((endRef.current - Date.now()) / 1000))
      setLeft(l)
      if (!l) { setRun(false); setLeft(dur); flash('⏰ Bloco concluído! Revise o que foi feito.') }
    }, 500)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  /* tema */
  useEffect(() => {
    const r = document.documentElement
    if (S.th) r.dataset.theme = S.th; else delete r.dataset.theme
    return () => { delete r.dataset.theme }
  }, [S.th])

  /* % de hábitos do dia -> histórico */
  const habL = getL(S, 'hab')
  const habN = habL.filter((i) => ckd(S, 'hab', i.id)).length
  const habPct = habL.length ? Math.round((habN / habL.length) * 100) : 0
  useEffect(() => {
    const t = dk(new Date())
    setS((s) => (s.h[t] === habPct ? s : { ...s, h: { ...s.h, [t]: habPct } }))
  }, [habPct])

  /* ---------- mutações ---------- */
  const setList = (k, fn) => setS((s) => ({ ...s, L: { ...s.L, [k]: fn(getL(s, k)) } }))
  const toggle = (k, id, on) => setS((s) => ({ ...s, k: { ...s.k, [per(DEF[k].sc) + ':' + id]: on ? 1 : 0 } }))
  const openM = (m) => setModal(m)

  const addItem = (k) => {
    const D = DEF[k]
    openM({ title: 'Novo item · ' + D.t, labels: D.cols || D.f || ['Texto'], vals: [], cb: (v) => {
      if (!v[0]?.trim()) return
      setList(k, (L) => [...L, { id: k + Date.now(), c: v.map((x) => (x || '').trim()) }])
    } })
  }
  const editItem = (k, it) => {
    const D = DEF[k]
    openM({ title: 'Editar item', labels: D.cols || D.f || ['Texto'], vals: it.c, cb: (v) => {
      if (!v[0]?.trim()) return
      setList(k, (L) => L.map((x) => (x.id === it.id ? { ...x, c: v.map((s) => (s || '').trim()) } : x)))
    } })
  }
  const delItem = (k, it) => {
    const i = getL(S, k).findIndex((x) => x.id === it.id)
    setList(k, (L) => L.filter((x) => x.id !== it.id))
    flash('Item excluído', () => setList(k, (L) => { const n = [...L]; n.splice(Math.min(i, n.length), 0, it); return n }))
  }
  const resetList = (k) => openM({
    title: 'Restaurar padrão', labels: [], ok: 'Restaurar',
    msg: `Isso desfaz edições, exclusões e itens adicionados em “${DEF[k].t}”.`,
    cb: () => setS((s) => { const L = { ...s.L }; delete L[k]; return { ...s, L } }),
  })
  const reorder = (k, fromId, toId, after) => setList(k, (L) => {
    const a = L.findIndex((i) => i.id === fromId)
    if (a < 0) return L
    const n = [...L]; const [m] = n.splice(a, 1)
    let b = n.findIndex((i) => i.id === toId)
    if (b < 0) return L
    if (after) b++
    n.splice(b, 0, m); return n
  })

  const dnd = (k, it) => ({
    draggable: true,
    onDragStart: (e) => { drag.current = { k, id: it.id }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(it.id)) },
    onDragOver: (e) => {
      const d = drag.current
      if (!d || d.k !== k || d.id === it.id) return
      e.preventDefault()
      const b = e.currentTarget.getBoundingClientRect()
      setOv({ id: it.id, after: e.clientY > b.top + b.height / 2 })
    },
    onDragLeave: () => setOv(null),
    onDrop: (e) => {
      const d = drag.current
      if (!d || d.k !== k) return
      e.preventDefault(); reorder(k, d.id, it.id, ov?.after); drag.current = null; setOv(null)
    },
    onDragEnd: () => { drag.current = null; setOv(null) },
  })
  const dropCls = (it) => (ov?.id === it.id ? (ov.after ? ' db' : ' dt') : '')

  const moveItem = (k, id, dir) => setList(k, (L) => {
    const i = L.findIndex((x) => x.id === id), j = i + dir
    if (i < 0 || j < 0 || j >= L.length) return L
    const n = [...L]; [n[i], n[j]] = [n[j], n[i]]; return n
  })

  const acts = (k, it) => (
    <span className="ac">
      <button className="ib mv" title="Subir" onClick={() => moveItem(k, it.id, -1)}>↑</button>
      <button className="ib mv" title="Descer" onClick={() => moveItem(k, it.id, 1)}>↓</button>
      <button className="ib" title="Editar" onClick={() => editItem(k, it)}>✎</button>
      <button className="ib" title="Excluir" onClick={() => delItem(k, it)}>🗑</button>
    </span>
  )

  /* ---------- card ---------- */
  const card = (k, extra) => {
    const D = DEF[k], L = getL(S, k)
    return (
      <section className="cd" key={k}>
        <header>
          <h2>{D.t}</h2>
          {D.sc && <span className="bg">{L.filter((i) => ckd(S, k, i.id)).length}/{L.length}</span>}
          <span className="sp" />
          <button className="bt" onClick={() => addItem(k)}>＋ Adicionar</button>
          <button className="ib" title="Restaurar itens padrão" onClick={() => resetList(k)}>↺</button>
        </header>
        {!L.length ? <p className="mu sm">Nada por aqui. Use “Adicionar”.</p>
          : D.cols ? (
            <div className="tw">
              <table>
                <thead><tr>{D.cols.map((c) => <th key={c}>{c}</th>)}<th /></tr></thead>
                <tbody>
                  {L.map((it) => (
                    <tr key={it.id} className={dropCls(it).trim()} {...dnd(k, it)}>
                      {D.cols.map((_, j) => <td key={j}>{it.c[j] || ''}</td>)}
                      <td>{acts(k, it)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : L.map((it, n) => {
            const c = D.sc && ckd(S, k, it.id)
            return (
              <div key={it.id} className={'rw' + (c ? ' dn' : '') + dropCls(it)} {...dnd(k, it)}>
                <span className="gr">⋮⋮</span>
                {D.num && <b className="nm">{n + 1}</b>}
                <label className="tx">
                  {D.sc && <input type="checkbox" checked={!!c} onChange={(e) => toggle(k, it.id, e.target.checked)} />}
                  <span>{it.c[0]}{it.c[1] && <small>{it.c[1]}</small>}</span>
                </label>
                {acts(k, it)}
              </div>
            )
          })}
        {extra}
      </section>
    )
  }

  /* ---------- páginas ---------- */
  const today = new Date()
  const cap = (s) => s[0].toUpperCase() + s.slice(1)
  const hoje = () => (
    <>
      <div className="hero">
        <div>
          <b>{cap(today.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))}</b>
          <div className="mu">{habN} de {habL.length} hábitos · {streak(S)}</div>
        </div>
        <div className="pr"><i style={{ width: habPct + '%' }} /></div>
        <span className="pc">{habPct}%</span>
      </div>
      <div className="g">{card('hab')}{card('tar' + today.getDay())}</div>
    </>
  )
  const rotinas = () => {
    const w = today.getDay(), r = rt || (w === 0 ? 'rdm' : w === 6 ? 'rsb' : 'rss')
    return (
      <>
        <div className="seg">
          {[['rss', 'Seg–Sex'], ['rsb', 'Sábado'], ['rdm', 'Domingo']].map(([id, l]) => (
            <button key={id} className={'bt' + (id === r ? ' on' : '')} onClick={() => setRt(id)}>{l}</button>
          ))}
        </div>
        <div className="g">{card(r)}</div>
      </>
    )
  }
  const plano = () => (
    <>
      <div className="g">
        {card('sem')}
        {card('men', <textarea rows={3} placeholder="Notas do mês: o que funcionou? O que ajustar?" value={S.n} onChange={(e) => setS((s) => ({ ...s, n: e.target.value }))} />)}
      </div>
      <div className="g" style={{ marginTop: 16 }}>{card('pan')}{card('pb')}{card('pri')}</div>
    </>
  )
  const fmt = () => p2(Math.floor(left / 60)) + ':' + p2(left % 60)
  const toggleD21 = (i) => setS((s) => ({ ...s, d21: s.d21.includes(i) ? s.d21.filter((x) => x !== i) : [...s.d21, i] }))
  const foco = () => (
    <div className="g">
      <section className="cd">
        <header><h2>Modo caverna</h2></header>
        <div className="tmr">{fmt()}</div>
        <div className="rowc">
          {[25, 50, 90].map((m) => <button key={m} className="bt" onClick={() => { setRun(false); setDur(m * 60); setLeft(m * 60) }}>{m} min</button>)}
        </div>
        <div className="rowc">
          <button className="bt pri" onClick={() => setRun((r) => !r)}>{run ? '⏸ Pausar' : '▶ Iniciar'}</button>
          <button className="bt" onClick={() => { setRun(false); setLeft(dur) }}>↺ Zerar</button>
        </div>
        <p className="mu sm">Celular no avião, notificações off, mesa limpa. Anote ideias soltas e revise no fim.</p>
      </section>
      {card('d21', (
        <>
          <div className="dys">
            {Array.from({ length: 21 }, (_, i) => <button key={i} className={'dy' + (S.d21.includes(i) ? ' on' : '')} onClick={() => toggleD21(i)}>{i + 1}</button>)}
          </div>
          <div className="pr"><i style={{ width: (S.d21.length / 21) * 100 + '%' }} /></div>
        </>
      ))}
      {card('min')}
    </div>
  )
  const revisao = () => {
    const bars = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i)
      const v = S.h[dk(d)] || 0
      bars.push(<div className="bar" key={i}><span>{v}%</span><i style={{ height: Math.max(v * 0.8, 2) }} /><span>{'DSTQQSS'[d.getDay()]}</span></div>)
    }
    return (
      <div className="g">
        <section className="cd">
          <header><h2>Histórico de hábitos</h2><span className="sp" /><span className="bg">7 dias</span></header>
          <div className="bars">{bars}</div>
          <p className="mu sm">{streak(S)}. O percentual do dia é registrado automaticamente.</p>
        </section>
        <section className="cd">
          <header><h2>Revisão semanal</h2><span className="sp" />
            <button className="bt" onClick={() => openM({ title: 'Limpar revisão', labels: [], ok: 'Limpar', msg: 'Apaga as respostas da revisão semanal.', cb: () => setS((s) => ({ ...s, rev: {} })) })}>Limpar</button>
          </header>
          {Q.map((q, i) => (
            <div key={i}>
              <div className="mu sm">{q}</div>
              <textarea rows={2} value={S.rev[i] || ''} onChange={(e) => setS((s) => ({ ...s, rev: { ...s.rev, [i]: e.target.value } }))} />
            </div>
          ))}
        </section>
      </div>
    )
  }
  const pages = { hoje, habitos: () => <div className="g">{card('alp')}{card('cri')}</div>, rotinas, plano,
    treino: () => <div className="g">{card('tre')}{card('est')}{card('laz')}</div>, foco, revisao }

  const toggleTheme = () => {
    const dark = (S.th || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark'
    setS((s) => ({ ...s, th: dark ? 'light' : 'dark' }))
  }
  const backup = () => openM({
    title: 'Backup', ok: 'Importar',
    labels: ['#Copie este texto para guardar seus dados. Para restaurar, cole um backup aqui e clique em Importar.'],
    vals: [JSON.stringify(S)],
    cb: (v) => {
      try {
        const o = JSON.parse(v[0])
        if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0
        setS({ ...EMPTY, ...o }); flash('Backup importado')
      } catch { flash('Texto de backup inválido') }
    },
  })

  return (
    <>
      <header className="hd">
        <Link className="bt" to="/" title="Voltar para a home">Home</Link>
        <h1>Painel de Alta Performance</h1>
        <button className="bt" onClick={backup} title="Exportar ou importar backup">Backup</button>
        <button className="bt" onClick={toggleTheme} title="Alternar tema claro/escuro">Tema</button>
      </header>
      <nav id="nav">
        {PG.map(([id, ic, l]) => <Link key={id} to={'/rotina/' + id} className={id === cur ? 'on' : ''}>{ic} {l}</Link>)}
      </nav>
      <main>{pages[cur]()}</main>

      {modal && <RModal m={modal} onClose={() => setModal(null)} />}
      {toast && (
        <div className="toast">
          {toast.msg}
          {toast.undo && <button className="bt" onClick={() => { toast.undo(); setToast(null) }}>Desfazer</button>}
        </div>
      )}
      <SaveBadge status={status} />
    </>
  )
}

export default function Routine() {
  useScopedCss(css)
  usePageMeta('Painel de Alta Performance', '🛡️', '#0f151c')
  return <Gate load={loadRoutine}>{(d) => <RoutineView initial={d} />}</Gate>
}
