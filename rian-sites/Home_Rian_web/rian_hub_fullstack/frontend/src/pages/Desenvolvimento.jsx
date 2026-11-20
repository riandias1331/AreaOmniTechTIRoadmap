import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/desenvolvimento.css?inline'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { defaultDesenvolvimento } from '../data/desenvolvimentoDefaults.js'

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean)
const csv = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)

const normTask = (t) => (Array.isArray(t) ? { t: t[0], d: !!t[1] } : t)
const norm = (d) => {
  Object.values(d.cs).forEach((s) => s.cards.forEach((c) => {
    for (const f in c) if (c[f] == null) delete c[f]
  }))
  Object.values(d.ck).forEach((s) => s.groups.forEach((g) => { g.tasks = g.tasks.map(normTask) }))
  d.tl.years.forEach((y) => { y.tasks = y.tasks.map(normTask) })
  if (d.ordem) d.ordem.groups.forEach((g) => { g.tasks = g.tasks.map(normTask) })
  return d
}

const COL = [['#d97b8f', 'Rosa'], ['#e8b86b', 'Dourado'], ['#4f9e7a', 'Verde'], ['#7fa9d0', 'Azul'], ['#a78bda', 'Roxo']]
const NAV = [
  ['Pilares', 'pilares'], ['Hoje', 'hoje'], ['Plano Alpha', 'plano'],
  ['Mensal', 'mensal'], ['Ordem', 'ordem'], ['Wishlist', 'wishlist'], ['Regras', 'regras'],
]
const STATUS_OPTS = [['0', 'Pendente'], ['1', 'Concluída']]
const WISH_ST = ['Novo', 'Quero', 'Comprando', 'Conquistado']
const WISH_SC = ['#7fa9d0', '#e8b86b', '#a78bda', '#4f9e7a']

function useDesenvolvimentoCss() {
  useEffect(() => {
    if (document.getElementById('desenvolvimento-css')) return
    const style = document.createElement('style')
    style.id = 'desenvolvimento-css'
    style.textContent = css
    document.head.appendChild(style)
    return () => {
      const el = document.getElementById('desenvolvimento-css')
      if (el) el.remove()
    }
  }, [])
}

function FModal({ title, fields, onSave, onClose }) {
  const [v, setV] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.k, f.v ?? (f.t === 'sel' ? f.o?.[0]?.[0] : '') ?? ''])))
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector('input,textarea')?.focus() }, [])
  const set = (k, val) => setV((o) => ({ ...o, [k]: val }))
  return (
    <div className="ov" onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="md" ref={ref}>
        <h3>{title}</h3>
        {fields.map((f) => (
          <div key={f.k}>
            <label>{f.l}</label>
            {f.t === 'area' ? (
              <textarea value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} />
            ) : f.t === 'sel' ? (
              <select value={v[f.k]} onChange={(e) => set(f.k, e.target.value)}>
                {f.o.map(([val, lab]) => <option key={val} value={val}>{lab}</option>)}
              </select>
            ) : (
              <input value={v[f.k]} onChange={(e) => set(f.k, e.target.value)} />
            )}
          </div>
        ))}
        <div className="row">
          <button onClick={onClose}>Cancelar</button>
          <button className="ok" onClick={() => onSave(v)}>Salvar</button>
        </div>
      </div>
    </div>
  )
}

function DesenvolvimentoView({ initial }) {
  const [data, setData] = useState(() => norm(structuredClone(initial?.data || defaultDesenvolvimento())))
  const [edit, setEdit] = useState(false)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)
  const fileRef = useRef(null)

  const showToast = (msg, error = false) => setToast({ msg, error })
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const commit = async (next) => {
    const prev = data
    setData(next)
    setSaving(true)
    try {
      await api.put('/desenvolvimento', { data: next })
    } catch (e) {
      setData(prev)
      showToast(e.message || 'Erro ao salvar', true)
    } finally {
      setSaving(false)
    }
  }
  const mutate = (fn) => {
    const next = structuredClone(data)
    fn(next)
    commit(next)
  }

  /* progresso */
  const allTasks = []
  Object.values(data.ck).forEach((s) => s.groups.forEach((g) => g.tasks.forEach((t) => allTasks.push(t))))
  data.tl.years.forEach((y) => y.tasks.forEach((t) => allTasks.push(t)))
  if (data.ordem) data.ordem.groups.forEach((g) => g.tasks.forEach((t) => allTasks.push(t)))
  const total = allTasks.length
  const done = allTasks.filter((t) => t.d).length
  const pct = total ? Math.round((done / total) * 100) : 0

  /* helpers genéricos */
  const mv = (get, i, dir) => {
    const j = i + dir
    if (j < 0 || j >= get(data).length) return
    mutate((d) => { const a = get(d);[a[i], a[j]] = [a[j], a[i]] })
  }
  const del = (get, i) => {
    if (!confirm('Excluir este item?')) return
    mutate((d) => { get(d).splice(i, 1) })
  }
  const ctl = (get, i, onEdit) => (
    <span className="ctl">
      <button onClick={(e) => { e.stopPropagation(); mv(get, i, -1) }}>↑</button>
      <button onClick={(e) => { e.stopPropagation(); mv(get, i, 1) }}>↓</button>
      <button onClick={(e) => { e.stopPropagation(); onEdit() }}>✎</button>
      <button onClick={(e) => { e.stopPropagation(); del(get, i) }}>✕</button>
    </span>
  )

  const secHead = (get) => {
    const sec = get(data)
    return (
      <div className="sh">
        <h2>{sec.t}{edit && (
          <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: sec.t }, { k: 's', l: 'Subtítulo', v: sec.s }],
            onSave: (v) => { setModal(null); mutate((d) => Object.assign(get(d), { t: v.t, s: v.s })) },
          })}>✎</button>
        )}</h2>
        <p className="sub">{sec.s}</p>
      </div>
    )
  }

  /* cards (pilares, regras) */
  const cardModal = (c, id, i) => {
    const o = c || {}
    const get = (d) => d.cs[id].cards
    setModal({
      title: c ? 'Editar card' : 'Novo card',
      fields: [
        { k: 'e', l: 'Emoji', v: o.e || '⭐' },
        { k: 't', l: 'Título', v: o.t },
        { k: 'p', l: 'Texto', t: 'area', v: o.p },
        { k: 'u', l: 'Link (opcional, https://...)', v: o.u },
        { k: 'l', l: 'Lista (um item por linha)', t: 'area', v: (o.l || []).join('\n') },
        { k: 'c', l: 'Etiquetas (separadas por vírgula)', v: (o.c || []).join(', ') },
        { k: 'cc', l: 'Cor das etiquetas', t: 'sel', v: o.cc || '', o: [['', 'Azul'], ['g', 'Dourado'], ['p', 'Roxo']] },
      ],
      onSave: (v) => {
        const n = { e: v.e, t: v.t, p: v.p, u: v.u.trim(), l: lines(v.l), c: csv(v.c), cc: v.cc }
        setModal(null)
        mutate((d) => {
          const a = get(d)
          if (c) a[i] = n
          else a.push(n)
        })
      },
    })
  }

  const cardSection = (id) => {
    const sec = data.cs[id]
    const get = (d) => d.cs[id].cards
    return (
      <section id={id} key={id}>
        {secHead((d) => d.cs[id])}
        <div className="grid">
          {sec.cards.map((c, i) => (
            <div className="card" key={i}>
              {edit && ctl(get, i, () => cardModal(c, id, i))}
              <div className="e">{c.e}</div>
              <h3>
                {c.u && /^https?:/.test(c.u)
                  ? <a href={c.u} target="_blank" rel="noopener">{c.t} ↗</a>
                  : c.t}
              </h3>
              {c.p && <p>{c.p}</p>}
              {c.l && c.l.length > 0 && <ul>{c.l.map((x, j) => <li key={j}>{x}</li>)}</ul>}
              {c.c && c.c.length > 0 && (
                <div className="chips l">
                  {c.c.map((x, j) => <span className={`chip ${c.cc || ''}`} key={j}>{x}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
        {edit && <button className="add" onClick={() => cardModal(null, id)}>+ Adicionar card</button>}
      </section>
    )
  }

  /* tarefas */
  const taskModal = (t, get, i) => setModal({
    title: t ? 'Editar tarefa' : 'Nova tarefa',
    fields: [
      { k: 't', l: 'Texto', v: t?.t },
      { k: 'd', l: 'Status', t: 'sel', v: t?.d ? '1' : '0', o: STATUS_OPTS },
    ],
    onSave: (v) => {
      setModal(null)
      if (!v.t.trim()) return
      const n = { t: v.t.trim(), d: v.d === '1' }
      mutate((d) => { const a = get(d); if (t) Object.assign(a[i], n); else a.push(n) })
    },
  })

  const taskList = (get, arr) => (
    <>
      {arr.map((t, i) => (
        <div key={i} className={`task${t.d ? ' done' : ''}`}
          onClick={() => mutate((d) => { const x = get(d)[i]; x.d = !x.d })}>
          <span className="box">{t.d ? '✓' : ''}</span>
          <span className="tx">{t.t}</span>
          {edit && ctl(get, i, () => taskModal(t, get, i))}
        </div>
      ))}
      {edit && <button className="add sm" onClick={() => taskModal(null, get)}>+ tarefa</button>}
    </>
  )

  /* grupos */
  const grpModal = (id, g, i) => setModal({
    title: g ? 'Editar grupo' : 'Novo grupo',
    fields: [
      { k: 'n', l: 'Nome', v: g?.n },
      { k: 'c', l: 'Cor', t: 'sel', v: g ? g.c : '#7fa9d0', o: COL },
    ],
    onSave: (v) => {
      setModal(null)
      mutate((d) => {
        const a = d.ck[id].groups
        if (g) Object.assign(a[i], { n: v.n, c: v.c })
        else a.push({ n: v.n, c: v.c, tasks: [] })
      })
    },
  })

  const checkSection = (id) => {
    const S = data.ck[id]
    if (!S) return null
    const groupsGet = (d) => d.ck[id].groups
    return (
      <section id={id}>
        {secHead((d) => d.ck[id])}
        <div className="two">
          {S.groups.map((g, gi) => (
            <div className="card pri" key={gi}>
              {edit && ctl(groupsGet, gi, () => grpModal(id, g, gi))}
              <h3><i className="dot" style={{ background: g.c }} />{g.n}</h3>
              {taskList((d) => d.ck[id].groups[gi].tasks, g.tasks)}
            </div>
          ))}
        </div>
        {edit && <button className="add" onClick={() => grpModal(id, null)}>+ Adicionar grupo</button>}
      </section>
    )
  }

  /* timeline (Plano Alpha) */
  const yrModal = (y, i) => setModal({
    title: y ? 'Editar fase' : 'Nova fase',
    fields: [
      { k: 'a', l: 'Período', v: y?.a },
      { k: 'y', l: 'Meta', v: y?.y },
      { k: 'now', l: 'Marcar como AGORA?', t: 'sel', v: y?.now ? '1' : '0', o: [['0', 'Não'], ['1', 'Sim']] },
    ],
    onSave: (v) => {
      setModal(null)
      mutate((d) => {
        const a = d.tl.years
        const n = { a: v.a, y: v.y, now: v.now === '1' ? 1 : 0 }
        if (v.now === '1') a.forEach((x) => { x.now = 0 })
        if (y) Object.assign(a[i], n)
        else a.push({ ...n, tasks: [] })
      })
    },
  })

  const timeline = () => {
    const T = data.tl
    const yearsGet = (d) => d.tl.years
    return (
      <section id="plano">
        {secHead((d) => d.tl)}
        <div className="bar"><i style={{ width: `${pct}%` }} /></div>
        <div className="tl">
          {T.years.map((y, i) => (
            <div key={i} className={`yr${y.now ? ' now' : ''}`}>
              <h3>
                {y.a}
                {y.y && <span>{y.y}</span>}
                {y.now && <b className="now-tag">AGORA</b>}
                {edit && ctl(yearsGet, i, () => yrModal(y, i))}
              </h3>
              {taskList((d) => d.tl.years[i].tasks, y.tasks)}
            </div>
          ))}
        </div>
        {edit && <button className="add" onClick={() => yrModal(null)}>+ Adicionar fase</button>}
      </section>
    )
  }

  /* ordem (fases estáticas, sem lixeira para não bagunçar) */
  const ordem = () => {
    const O = data.ordem
    if (!O) return null
    return (
      <section id="ordem">
        {secHead((d) => d.ordem)}
        <div className="two">
          {O.groups.map((g, gi) => (
            <div className="card pri" key={gi}>
              <h3><i className="dot" style={{ background: g.c }} />{g.n}</h3>
              {taskList((d) => d.ordem.groups[gi].tasks, g.tasks)}
            </div>
          ))}
        </div>
      </section>
    )
  }

  /* wishlist */
  const wishModal = (x, i) => setModal({
    title: x ? 'Editar item' : 'Novo item',
    fields: [
      { k: 'n', l: 'Nome do item', v: x?.n },
      { k: 'x', l: 'Observação (categoria, marca, preço)', t: 'area', v: x?.x },
      { k: 's', l: 'Status', t: 'sel', v: x?.s || 'Quero', o: WISH_ST.map((t) => [t, t]) },
    ],
    onSave: (v) => {
      setModal(null)
      mutate((d) => {
        if (x) Object.assign(d.wish.items[i], v)
        else d.wish.items.push(v)
      })
    },
  })

  const wishlist = () => {
    const W = data.wish
    return (
      <section id="wishlist">
        {secHead((d) => d.wish)}
        <div className="chips" style={{ justifyContent: 'flex-start', marginBottom: 14 }}>
          {WISH_ST.map((t) => <span className="chip" key={t}>{t}: {W.items.filter((x) => x.s === t).length}</span>)}
        </div>
        {W.items.map((x, i) => (
          <div key={i} className="task lead"
            onClick={() => !edit && mutate((d) => {
              const it = d.wish.items[i]
              it.s = WISH_ST[(WISH_ST.indexOf(it.s) + 1) % WISH_ST.length]
            })}>
            <span className="box" style={{ display: 'none' }} />
            <span><b>{x.n}</b>{x.x && <small style={{ color: 'var(--faint)', marginLeft: 8 }}>{x.x}</small>}</span>
            <span className="st" style={{ background: WISH_SC[Math.max(0, WISH_ST.indexOf(x.s))] }}>{x.s}</span>
            {edit && ctl((d) => d.wish.items, i, () => wishModal(x, i))}
          </div>
        ))}
        {edit && <button className="add" onClick={() => wishModal(null)}>+ Novo item</button>}
      </section>
    )
  }

  /* ferramentas */
  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }))
    a.download = 'desenvolvimento-dados.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const importJson = (e) => {
    const f = e.target.files[0]
    e.target.value = ''
    if (!f) return
    const r = new FileReader()
    r.onload = () => {
      try {
        const x = JSON.parse(r.result)
        if (!x.cs || !x.tl || !x.ck) throw new Error('invalid')
        commit(norm(x))
      } catch {
        alert('Arquivo inválido.')
      }
    }
    r.readAsText(f)
  }
  const restore = () => {
    if (!confirm('Voltar ao conteúdo original? Suas edições serão perdidas.')) return
    commit(norm(structuredClone(defaultDesenvolvimento())))
  }

  return (
    <div className="desenvolvimento-page">
      <nav>
        <div className="wrap">
          <Link to="/" className="back">← Hub</Link>
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}>{label}</a>
          ))}
        </div>
      </nav>

      <div className="wrap">
        <header className="hero" id="hero">
          <div className="badge">{data.hero.badge}</div>
          <h1>{data.hero.name}</h1>
          <p>{data.hero.tag}</p>
          <div className="chips">
            {data.hero.chips.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
          {edit && (
            <button className="add" onClick={() => setModal({
              title: 'Editar topo',
              fields: [
                { k: 'badge', l: 'Selo', v: data.hero.badge },
                { k: 'name', l: 'Nome', v: data.hero.name },
                { k: 'tag', l: 'Frase', t: 'area', v: data.hero.tag },
                { k: 'chips', l: 'Etiquetas (vírgula)', v: data.hero.chips.join(', ') },
              ],
              onSave: (v) => {
                setModal(null)
                mutate((d) => Object.assign(d.hero, { badge: v.badge, name: v.name, tag: v.tag, chips: csv(v.chips) }))
              },
            })}>✎ Editar topo</button>
          )}
        </header>

        <div className="stats" id="stats">
          {data.stats.map((s, i) => (
            <div className="stat" key={i}>
              <b>{s.auto ? `${pct}%` : s.v}</b>
              <span>{s.l}</span>
              {edit && ctl((d) => d.stats, i, () => setModal({
                title: 'Editar número',
                fields: [
                  ...(s.auto ? [] : [{ k: 'v', l: 'Valor', v: s.v }]),
                  { k: 'l', l: 'Descrição', v: s.l },
                ],
                onSave: (v) => { setModal(null); mutate((d) => Object.assign(d.stats[i], v)) },
              }))}
            </div>
          ))}
          {edit && (
            <button className="add" onClick={() => setModal({
              title: 'Novo número',
              fields: [{ k: 'v', l: 'Valor' }, { k: 'l', l: 'Descrição' }],
              onSave: (v) => { setModal(null); mutate((d) => { d.stats.push({ v: v.v, l: v.l }) }) },
            })}>+ número</button>
          )}
        </div>

        {cardSection('pilares')}
        {checkSection('hoje')}
        {timeline()}
        {checkSection('mensal')}
        {ordem()}
        {wishlist()}
        {cardSection('regras')}
      </div>

      <footer>
        <div className="wrap">
          🗿 Alpha Mode · 1% todo dia · disciplina &amp; constância
          <br />
          <Link to="/">← Voltar ao Hub</Link>
        </div>
      </footer>

      <div className="tool" id="tool">
        {edit && <button onClick={exportJson}>⬇ Exportar</button>}
        {edit && <button onClick={() => fileRef.current?.click()}>⬆ Importar</button>}
        {edit && <button onClick={restore}>↺ Restaurar</button>}
        <button className={edit ? 'on' : ''} onClick={() => setEdit((v) => !v)}>
          {edit ? '✓ Concluir edição' : '✏️ Editar'}
        </button>
      </div>
      <input ref={fileRef} type="file" accept=".json" hidden onChange={importJson} />

      {modal && <FModal {...modal} onClose={() => setModal(null)} />}
      {toast && <div className={`toast show${toast.error ? ' error' : ''}`}><span>{toast.msg}</span></div>}
      {saving && <div className="saving">Salvando…</div>}
    </div>
  )
}

async function loadDesenvolvimento() {
  const b = await api.get('/desenvolvimento')
  if (!b || !b.data || !b.data.cs || !b.data.ck || !b.data.tl) {
    return api.put('/desenvolvimento', { data: defaultDesenvolvimento() })
  }
  return b
}

export default function DesenvolvimentoPage() {
  useDesenvolvimentoCss()
  usePageMeta('🗿 Alpha · Desenvolvimento Pessoal', '🗿')
  return <Gate load={loadDesenvolvimento}>{(d) => <DesenvolvimentoView initial={d} />}</Gate>
}