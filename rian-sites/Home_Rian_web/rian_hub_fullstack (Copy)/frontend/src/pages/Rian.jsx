import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/rian.css?inline'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { defaultRian } from '../data/rianDefaults.js'

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean)
const csv = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)

function useRianCss() {
  useEffect(() => {
    if (document.getElementById('rian-css')) return
    const style = document.createElement('style')
    style.id = 'rian-css'
    style.textContent = css
    document.head.appendChild(style)
    return () => {
      const el = document.getElementById('rian-css')
      if (el) el.remove()
    }
  }, [])
}

function FModal({ title, fields, values, onSave, onClose }) {
  const [v, setV] = useState(values || {})
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector('input,textarea,select')?.focus() }, [])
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
              <textarea value={v[f.k] ?? ''} onChange={(e) => set(f.k, e.target.value)} />
            ) : f.t === 'sel' ? (
              <select value={v[f.k] ?? f.o?.[0]?.[0] ?? ''} onChange={(e) => set(f.k, e.target.value)}>
                {(f.o || []).map(([val, lab]) => <option key={val} value={val}>{lab}</option>)}
              </select>
            ) : (
              <input value={v[f.k] ?? ''} onChange={(e) => set(f.k, e.target.value)} />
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

function RianView({ initial }) {
  const [data, setData] = useState(initial?.data || defaultRian())
  const [edit, setEdit] = useState(false)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)

  const showToast = (msg, error = false) => setToast({ msg, error })
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const save = async (next) => {
    setSaving(true)
    try {
      await api.put('/rian', { data: next })
      setData(next)
    } catch (e) {
      showToast(e.message || 'Erro ao salvar', true)
    } finally {
      setSaving(false)
    }
  }
  const commit = (next) => save(next)

  /* ---------- cálculo de progresso ---------- */
  const allTasks = data.tl.years.flatMap((y) => y.tasks)
  const total = allTasks.length
  const done = allTasks.filter((t) => t.d).length
  const pct = total ? Math.round((done / total) * 100) : 0

  /* ---------- helpers ---------- */
  const cardModal = (c, secId) => {
    const o = c || {}
    setModal({
      title: c ? 'Editar card' : 'Novo card',
      fields: [
        { k: 'e', l: 'Emoji', v: o.e || '⭐' },
        { k: 't', l: 'Título', v: o.t },
        { k: 'p', l: 'Texto', t: 'area', v: o.p },
        { k: 'l', l: 'Lista (um item por linha)', t: 'area', v: (o.l || []).join('\n') },
        { k: 'c', l: 'Etiquetas (vírgula)', v: (o.c || []).join(', ') },
        { k: 'cc', l: 'Cor das etiquetas', t: 'sel', v: o.cc || '', o: [['', 'Azul'], ['g', 'Dourado'], ['p', 'Roxo']] },
      ],
      values: o,
      onSave: (v) => {
        const n = { e: v.e, t: v.t, p: v.p, l: lines(v.l), c: csv(v.c), cc: v.cc }
        const cards = c
          ? data.cs[secId].cards.map((x) => x === c ? n : x)
          : [...data.cs[secId].cards, n]
        setModal(null)
        commit({ ...data, cs: { ...data.cs, [secId]: { ...data.cs[secId], cards } } })
      },
    })
  }

  const delCard = (secId, i) => {
    if (!confirm('Excluir este card?')) return
    const cards = data.cs[secId].cards.filter((_, j) => j !== i)
    commit({ ...data, cs: { ...data.cs, [secId]: { ...data.cs[secId], cards } } })
  }

  const taskModal = (t, groupId, gi) => setModal({
    title: t ? 'Editar tarefa' : 'Nova tarefa',
    fields: [
      { k: 't', l: 'Texto', v: t?.t },
      { k: 'd', l: 'Status', t: 'sel', v: t?.d ? '1' : '0', o: [['0', 'Pendente'], ['1', 'Concluída']] },
    ],
    values: { t: t?.t || '', d: t?.d ? '1' : '0' },
    onSave: (v) => {
      if (!v.t.trim()) return
      const n = { t: v.t.trim(), d: v.d === '1' ? 1 : 0 }
      const groups = data.pri.groups.map((g, j) => j !== gi ? g : {
        ...g, tasks: t ? g.tasks.map((x) => x === t ? n : x) : [...g.tasks, n],
      })
      setModal(null)
      commit({ ...data, pri: { ...data.pri, groups } })
    },
  })

  const toggleTask = (gi, ti) => {
    const groups = data.pri.groups.map((g, j) => j !== gi ? g : {
      ...g, tasks: g.tasks.map((x, k) => k !== ti ? x : { ...x, d: x.d ? 0 : 1 }),
    })
    commit({ ...data, pri: { ...data.pri, groups } })
  }

  const delTask = (gi, ti) => {
    if (!confirm('Excluir esta tarefa?')) return
    const groups = data.pri.groups.map((g, j) => j !== gi ? g : {
      ...g, tasks: g.tasks.filter((_, k) => k !== ti),
    })
    commit({ ...data, pri: { ...data.pri, groups } })
  }

  const grpModal = (g, gi) => setModal({
    title: g ? 'Editar grupo' : 'Novo grupo',
    fields: [
      { k: 'n', l: 'Nome', v: g?.n },
      { k: 'c', l: 'Cor', t: 'sel', v: g?.c || '#7fa9d0', o: [['#d97b8f', 'Rosa'], ['#e8b86b', 'Dourado'], ['#4f9e7a', 'Verde'], ['#7fa9d0', 'Azul'], ['#a78bda', 'Roxo']] },
    ],
    values: g || {},
    onSave: (v) => {
      const groups = g
        ? data.pri.groups.map((x, j) => j !== gi ? x : { ...x, n: v.n, c: v.c })
        : [...data.pri.groups, { n: v.n, c: v.c, tasks: [] }]
      setModal(null)
      commit({ ...data, pri: { ...data.pri, groups } })
    },
  })

  const yrModal = (y, yi) => setModal({
    title: y ? 'Editar fase' : 'Nova fase',
    fields: [
      { k: 'a', l: 'Idade ou faixa', v: y?.a },
      { k: 'y', l: 'Ano (opcional)', v: y?.y },
      { k: 'now', l: 'Marcar como AGORA?', t: 'sel', v: y?.now ? '1' : '0', o: [['0', 'Não'], ['1', 'Sim']] },
    ],
    values: y || {},
    onSave: (v) => {
      const years = y
        ? data.tl.years.map((x, j) => j !== yi ? x : { ...x, a: v.a, y: v.y, now: v.now === '1' ? 1 : 0 })
        : [...data.tl.years, { a: v.a, y: v.y, now: v.now === '1' ? 1 : 0, tasks: [] }]
      setModal(null)
      commit({ ...data, tl: { ...data.tl, years: v.now === '1' ? years.map((x, j) => j === yi ? x : { ...x, now: 0 }) : years } })
    },
  })

  const restore = () => {
    if (!confirm('Restaurar conteúdo original? Suas edições serão perdidas.')) return
    commit(defaultRian())
  }

  const SECTION_IDS = ['sobre', 'metas', 'sonhos']

  return (
    <div className="rn-page">
      <nav>
        <div className="wrap">
          <Link to="/" className="back">← Hub</Link>
          {['Sobre', 'Metas', 'Prioridades', 'Linha do tempo', 'Sonhos'].map((label, i) => (
            <a key={label} href={`#${['sobre', 'metas', 'prioridades', 'timeline', 'sonhos'][i]}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(['sobre', 'metas', 'prioridades', 'timeline', 'sonhos'][i])?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}>{label}</a>
          ))}
        </div>
      </nav>

      <div className="wrap">
        <header className="hero">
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
              values: data.hero,
              onSave: (v) => { setModal(null); commit({ ...data, hero: { ...v, chips: csv(v.chips) } }) },
            })}>✎ Editar topo</button>
          )}
        </header>

        <div className="stats">
          {data.stats.map((s, i) => (
            <div className="stat" key={i}>
              <b>{s.auto ? `${pct}%` : s.v}</b>
              <span>{s.l}</span>
              {edit && (
                <span className="ctl">
                  <button onClick={() => setModal({
                    title: 'Editar número',
                    fields: [
                      ...(s.auto ? [] : [{ k: 'v', l: 'Valor', v: s.v }]),
                      { k: 'l', l: 'Descrição', v: s.l },
                    ],
                    values: s,
                    onSave: (v) => {
                      const stats = data.stats.map((x, j) => j !== i ? x : { ...x, ...v })
                      setModal(null); commit({ ...data, stats })
                    },
                  })}>✎</button>
                </span>
              )}
            </div>
          ))}
        </div>

        {/* ===== SOBRE ===== */}
        <section id="sobre">
          <h2>{data.cs.sobre.t}{edit && <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: data.cs.sobre.t }, { k: 's', l: 'Subtítulo', v: data.cs.sobre.s }],
            values: { t: data.cs.sobre.t, s: data.cs.sobre.s },
            onSave: (v) => { setModal(null); commit({ ...data, cs: { ...data.cs, sobre: { ...data.cs.sobre, t: v.t, s: v.s } } }) },
          })}>✎</button>}</h2>
          <p className="sub">{data.cs.sobre.s}</p>
          <div className="grid">
            {data.cs.sobre.cards.map((c, i) => (
              <div className="card" key={i}>
                <div className="e">{c.e}</div>
                <h3>{c.t}</h3>
                {c.p && <p>{c.p}</p>}
                {c.l && c.l.length > 0 && <ul>{c.l.map((x, j) => <li key={j}>{x}</li>)}</ul>}
                {c.c && c.c.length > 0 && (
                  <div className="chips l">
                    {c.c.map((x, j) => <span className={`chip ${c.cc || ''}`} key={j}>{x}</span>)}
                  </div>
                )}
                {edit && (
                  <span className="ctl">
                    <button onClick={() => cardModal(c, 'sobre')}>✎</button>
                    <button onClick={() => delCard('sobre', i)}>✕</button>
                  </span>
                )}
              </div>
            ))}
          </div>
          {edit && <button className="add" onClick={() => cardModal(null, 'sobre')}>+ Adicionar card</button>}
        </section>

        {/* ===== QUOTE ===== */}
        <div className="quote">
          {data.quote.t}
          <small>{data.quote.s}</small>
          {edit && (
            <button className="add" onClick={() => setModal({
              title: 'Editar frase',
              fields: [
                { k: 't', l: 'Frase', t: 'area', v: data.quote.t },
                { k: 's', l: 'Legenda', v: data.quote.s },
              ],
              values: data.quote,
              onSave: (v) => { setModal(null); commit({ ...data, quote: v }) },
            })}>✎ Editar frase</button>
          )}
        </div>

        {/* ===== METAS ===== */}
        <section id="metas">
          <h2>{data.cs.metas.t}{edit && <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: data.cs.metas.t }, { k: 's', l: 'Subtítulo', v: data.cs.metas.s }],
            values: { t: data.cs.metas.t, s: data.cs.metas.s },
            onSave: (v) => { setModal(null); commit({ ...data, cs: { ...data.cs, metas: { ...data.cs.metas, t: v.t, s: v.s } } }) },
          })}>✎</button>}</h2>
          <p className="sub">{data.cs.metas.s}</p>
          <div className="grid">
            {data.cs.metas.cards.map((c, i) => (
              <div className="card" key={i}>
                <div className="e">{c.e}</div>
                <h3>{c.t}</h3>
                {c.p && <p>{c.p}</p>}
                {c.l && c.l.length > 0 && <ul>{c.l.map((x, j) => <li key={j}>{x}</li>)}</ul>}
                {c.c && c.c.length > 0 && (
                  <div className="chips l">
                    {c.c.map((x, j) => <span className={`chip ${c.cc || ''}`} key={j}>{x}</span>)}
                  </div>
                )}
                {edit && (
                  <span className="ctl">
                    <button onClick={() => cardModal(c, 'metas')}>✎</button>
                    <button onClick={() => delCard('metas', i)}>✕</button>
                  </span>
                )}
              </div>
            ))}
          </div>
          {edit && <button className="add" onClick={() => cardModal(null, 'metas')}>+ Adicionar card</button>}
        </section>

        {/* ===== PRIORIDADES ===== */}
        <section id="prioridades">
          <h2>{data.pri.t}{edit && <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: data.pri.t }, { k: 's', l: 'Subtítulo', v: data.pri.s }],
            values: { t: data.pri.t, s: data.pri.s },
            onSave: (v) => { setModal(null); commit({ ...data, pri: { ...data.pri, t: v.t, s: v.s } }) },
          })}>✎</button>}</h2>
          <p className="sub">{data.pri.s}</p>
          <div className="two">
            {data.pri.groups.map((g, gi) => (
              <div className="card pri" key={gi}>
                <h3><i className="dot" style={{ background: g.c }} />{g.n}
                  {edit && (
                    <span className="ctl">
                      <button onClick={() => grpModal(g, gi)}>✎</button>
                      <button onClick={() => {
                        if (!confirm('Excluir este grupo?')) return
                        commit({ ...data, pri: { ...data.pri, groups: data.pri.groups.filter((_, j) => j !== gi) } })
                      }}>✕</button>
                    </span>
                  )}
                </h3>
                {g.tasks.map((t, ti) => (
                  <div key={ti} className={`task${t.d ? ' done' : ''}`} onClick={() => !edit && toggleTask(gi, ti)}>
                    <span className="box">{t.d ? '✓' : ''}</span>
                    <span className="tx">{t.t}</span>
                    {edit && (
                      <span className="ctl">
                        <button onClick={(e) => { e.stopPropagation(); taskModal(t, 'pri', gi) }}>✎</button>
                        <button onClick={(e) => { e.stopPropagation(); delTask(gi, ti) }}>✕</button>
                      </span>
                    )}
                  </div>
                ))}
                {edit && <button className="add sm" onClick={() => taskModal(null, 'pri', gi)}>+ tarefa</button>}
              </div>
            ))}
          </div>
          {edit && <button className="add" onClick={() => grpModal(null, -1)}>+ Adicionar grupo</button>}
        </section>

        {/* ===== TIMELINE ===== */}
        <section id="timeline">
          <h2>{data.tl.t}{edit && <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: data.tl.t }, { k: 's', l: 'Subtítulo', v: data.tl.s }],
            values: { t: data.tl.t, s: data.tl.s },
            onSave: (v) => { setModal(null); commit({ ...data, tl: { ...data.tl, t: v.t, s: v.s } }) },
          })}>✎</button>}</h2>
          <p className="sub">{data.tl.s}</p>
          <div className="bar"><i style={{ width: `${pct}%` }} /></div>
          <div className="tl">
            {data.tl.years.map((y, yi) => (
              <div key={yi} className={`yr${y.now ? ' now' : ''}`}>
                <h3>
                  {y.a} anos
                  {y.y && <span>{y.y}</span>}
                  {y.now && <b className="now-tag">AGORA</b>}
                  {edit && (
                    <span className="ctl">
                      <button onClick={() => yrModal(y, yi)}>✎</button>
                      <button onClick={() => {
                        if (!confirm('Excluir esta fase?')) return
                        commit({ ...data, tl: { ...data.tl, years: data.tl.years.filter((_, j) => j !== yi) } })
                      }}>✕</button>
                    </span>
                  )}
                </h3>
                {y.tasks.map((t, ti) => (
                  <div key={ti} className={`task${t.d ? ' done' : ''}`}
                    onClick={() => {
                      if (edit) return
                      const years = data.tl.years.map((yy, j) => j !== yi ? yy : {
                        ...yy, tasks: yy.tasks.map((x, k) => k !== ti ? x : { ...x, d: x.d ? 0 : 1 }),
                      })
                      commit({ ...data, tl: { ...data.tl, years } })
                    }}>
                    <span className="box">{t.d ? '✓' : ''}</span>
                    <span className="tx">{t.t}</span>
                    {edit && (
                      <span className="ctl">
                        <button onClick={(e) => {
                          e.stopPropagation()
                          setModal({
                            title: 'Editar tarefa',
                            fields: [
                              { k: 't', l: 'Texto', v: t.t },
                              { k: 'd', l: 'Status', t: 'sel', v: t.d ? '1' : '0', o: [['0', 'Pendente'], ['1', 'Concluída']] },
                            ],
                            values: t,
                            onSave: (v) => {
                              const years = data.tl.years.map((yy, j) => j !== yi ? yy : {
                                ...yy, tasks: yy.tasks.map((x, k) => k !== ti ? x : { t: v.t, d: v.d === '1' ? 1 : 0 }),
                              })
                              setModal(null); commit({ ...data, tl: { ...data.tl, years } })
                            },
                          })
                        }}>✎</button>
                        <button onClick={(e) => {
                          e.stopPropagation()
                          if (!confirm('Excluir esta tarefa?')) return
                          const years = data.tl.years.map((yy, j) => j !== yi ? yy : {
                            ...yy, tasks: yy.tasks.filter((_, k) => k !== ti),
                          })
                          commit({ ...data, tl: { ...data.tl, years } })
                        }}>✕</button>
                      </span>
                    )}
                  </div>
                ))}
                {edit && (
                  <button className="add sm" onClick={() => setModal({
                    title: 'Nova tarefa',
                    fields: [
                      { k: 't', l: 'Texto' },
                      { k: 'd', l: 'Status', t: 'sel', v: '0', o: [['0', 'Pendente'], ['1', 'Concluída']] },
                    ],
                    values: { t: '', d: '0' },
                    onSave: (v) => {
                      if (!v.t.trim()) return
                      const years = data.tl.years.map((yy, j) => j !== yi ? yy : {
                        ...yy, tasks: [...yy.tasks, { t: v.t.trim(), d: v.d === '1' ? 1 : 0 }],
                      })
                      setModal(null); commit({ ...data, tl: { ...data.tl, years } })
                    },
                  })}>+ tarefa</button>
                )}
              </div>
            ))}
          </div>
          {edit && <button className="add" onClick={() => yrModal(null, -1)}>+ Adicionar fase</button>}
        </section>

        {/* ===== SONHOS ===== */}
        <section id="sonhos" className="garage">
          <h2>{data.cs.sonhos.t}{edit && <button className="mini" onClick={() => setModal({
            title: 'Editar título',
            fields: [{ k: 't', l: 'Título', v: data.cs.sonhos.t }, { k: 's', l: 'Subtítulo', v: data.cs.sonhos.s }],
            values: { t: data.cs.sonhos.t, s: data.cs.sonhos.s },
            onSave: (v) => { setModal(null); commit({ ...data, cs: { ...data.cs, sonhos: { ...data.cs.sonhos, t: v.t, s: v.s } } }) },
          })}>✎</button>}</h2>
          <p className="sub">{data.cs.sonhos.s}</p>
          <div className="grid">
            {data.cs.sonhos.cards.map((c, i) => (
              <div className="card" key={i}>
                <div className="e">{c.e}</div>
                <h3>{c.t}</h3>
                {c.p && <p>{c.p}</p>}
                {c.l && c.l.length > 0 && <ul>{c.l.map((x, j) => <li key={j}>{x}</li>)}</ul>}
                {c.c && c.c.length > 0 && (
                  <div className="chips l">
                    {c.c.map((x, j) => <span className={`chip ${c.cc || ''}`} key={j}>{x}</span>)}
                  </div>
                )}
                {edit && (
                  <span className="ctl">
                    <button onClick={() => cardModal(c, 'sonhos')}>✎</button>
                    <button onClick={() => delCard('sonhos', i)}>✕</button>
                  </span>
                )}
              </div>
            ))}
          </div>
          {edit && <button className="add" onClick={() => cardModal(null, 'sonhos')}>+ Adicionar card</button>}
        </section>

        <footer>
          🛡️ 1% todo dia · disciplina &amp; constância
          <br />
          <Link to="/">← Voltar ao Hub</Link>
        </footer>
      </div>

      <div className="tool">
        {edit && <button onClick={restore}>↺ Restaurar</button>}
        <button className={edit ? 'on' : ''} onClick={() => setEdit((v) => !v)}>
          {edit ? '✓ Concluir edição' : '✏️ Editar'}
        </button>
      </div>

      {modal && <FModal {...modal} onClose={() => setModal(null)} />}
      {toast && <div className={`toast show${toast.error ? ' error' : ''}`}><span>{toast.msg}</span></div>}
      {saving && <div className="saving">Salvando…</div>}
    </div>
  )
}

async function loadRian() {
  const b = await api.get('/rian')
  if (!b || !b.data || !b.data.cs) {
    return api.put('/rian', { data: defaultRian() })
  }
  return b
}

export default function RianPage() {
  useRianCss()
  usePageMeta('🎯 Rian Dias · 1% todo dia', '🎯')
  return <Gate load={loadRian}>{(d) => <RianView initial={d} />}</Gate>
}