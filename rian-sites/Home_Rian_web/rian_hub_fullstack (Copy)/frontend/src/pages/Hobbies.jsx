import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/hobbies.css?inline'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { defaultHobbies } from '../data/hobbiesDefaults.js'

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean)
const csv = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)

/* injeta o CSS uma vez, remove ao desmontar */
function useHobbiesCss() {
  useEffect(() => {
    if (document.getElementById('hobbies-css')) return
    const style = document.createElement('style')
    style.id = 'hobbies-css'
    style.textContent = css
    document.head.appendChild(style)
    return () => {
      // só remove se a página sair; se voltar, reinjeta
      const el = document.getElementById('hobbies-css')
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

function HobbiesView({ initial }) {
  const [data, setData] = useState(initial?.data || defaultHobbies())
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
      await api.put('/hobbies', { data: next })
      setData(next)
    } catch (e) {
      showToast(e.message || 'Erro ao salvar', true)
    } finally {
      setSaving(false)
    }
  }
  const commit = (next) => save(next)

  const cardModal = (c, secId) => {
    const o = c || {}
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
      values: o,
      onSave: (v) => {
        const n = { e: v.e, t: v.t, p: v.p, l: lines(v.l), c: csv(v.c) }
        if (v.u && v.u.trim()) n.u = v.u.trim()
        if (v.cc) n.cc = v.cc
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

  const taskModal = (t, ckId, gi) => setModal({
    title: t ? 'Editar tarefa' : 'Nova tarefa',
    fields: [
      { k: 't', l: 'Texto', v: t?.t },
      { k: 'd', l: 'Status', t: 'sel', v: t?.d ? '1' : '0', o: [['0', 'Pendente'], ['1', 'Concluída']] },
    ],
    values: { t: t?.t || '', d: t?.d ? '1' : '0' },
    onSave: (v) => {
      if (!v.t.trim()) return
      const n = { t: v.t.trim(), d: v.d === '1' ? 1 : 0 }
      const groups = data.ck[ckId].groups.map((g, j) => j !== gi ? g : {
        ...g, tasks: t ? g.tasks.map((x) => x === t ? n : x) : [...g.tasks, n],
      })
      setModal(null)
      commit({ ...data, ck: { ...data.ck, [ckId]: { ...data.ck[ckId], groups } } })
    },
  })

  const toggleTask = (ckId, gi, ti) => {
    const groups = data.ck[ckId].groups.map((g, j) => j !== gi ? g : {
      ...g, tasks: g.tasks.map((x, k) => k !== ti ? x : { ...x, d: x.d ? 0 : 1 }),
    })
    commit({ ...data, ck: { ...data.ck, [ckId]: { ...data.ck[ckId], groups } } })
  }

  const delTask = (ckId, gi, ti) => {
    if (!confirm('Excluir esta tarefa?')) return
    const groups = data.ck[ckId].groups.map((g, j) => j !== gi ? g : {
      ...g, tasks: g.tasks.filter((_, k) => k !== ti),
    })
    commit({ ...data, ck: { ...data.ck, [ckId]: { ...data.ck[ckId], groups } } })
  }

  const restore = () => {
    if (!confirm('Restaurar conteúdo original? Suas edições serão perdidas.')) return
    commit(defaultHobbies())
  }

  const allTasks = []
  Object.values(data.ck).forEach((s) => s.groups.forEach((g) => g.tasks.forEach((t) => allTasks.push(t))))
  data.tl.years.forEach((y) => y.tasks.forEach((t) => allTasks.push(t)))
  const total = allTasks.length
  const done = allTasks.filter((t) => t.d).length
  const pct = total ? Math.round((done / total) * 100) : 0

  const SECTION_IDS = ['games', 'carros', 'esportes', 'tecnologia', 'mesa']

  return (
    <div className="hb-page">
      <nav>
        <div className="wrap">
          <Link to="/" className="back">← Hub</Link>
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}>{data.cs[id].t}</a>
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

        {SECTION_IDS.map((id) => {
          const sec = data.cs[id]
          return (
            <section id={id} key={id}>
              <h2>{sec.t}{edit && <button className="mini" onClick={() => setModal({
                title: 'Editar título',
                fields: [{ k: 't', l: 'Título', v: sec.t }, { k: 's', l: 'Subtítulo', v: sec.s }],
                values: { t: sec.t, s: sec.s },
                onSave: (v) => { setModal(null); commit({ ...data, cs: { ...data.cs, [id]: { ...sec, t: v.t, s: v.s } } }) },
              })}>✎</button>}</h2>
              <p className="sub">{sec.s}</p>
              <div className="grid">
                {sec.cards.map((c, i) => (
                  <div className="card" key={i}>
                    <div className="e">{c.e}</div>
                    <h3>
                      {c.u && /^https?:/.test(c.u)
                        ? <a href={c.u} target="_blank" rel="noopener">{c.t} ↗</a>
                        : c.t}
                    </h3>
                    {c.p && <p>{c.p}</p>}
                    {c.l && c.l.length > 0 && (
                      <ul>{c.l.map((x, j) => <li key={j}>{x}</li>)}</ul>
                    )}
                    {c.c && c.c.length > 0 && (
                      <div className="chips l">
                        {c.c.map((x, j) => <span className={`chip ${c.cc || ''}`} key={j}>{x}</span>)}
                      </div>
                    )}
                    {edit && (
                      <span className="ctl">
                        <button onClick={() => cardModal(c, id)}>✎</button>
                        <button onClick={() => delCard(id, i)}>✕</button>
                      </span>
                    )}
                  </div>
                ))}
              </div>
              {edit && <button className="add" onClick={() => cardModal(null, id)}>+ Adicionar card</button>}
            </section>
          )
        })}

        <section id="hoje">
          <h2>{data.ck.hoje.t}</h2>
          <p className="sub">{data.ck.hoje.s}</p>
          <div className="two">
            {data.ck.hoje.groups.map((g, gi) => (
              <div className="card pri" key={gi}>
                <h3><i className="dot" style={{ background: g.c }} />{g.n}</h3>
                {g.tasks.map((t, ti) => (
                  <div key={ti} className={`task${t.d ? ' done' : ''}`} onClick={() => !edit && toggleTask('hoje', gi, ti)}>
                    <span className="box">{t.d ? '✓' : ''}</span>
                    <span className="tx">{t.t}</span>
                    {edit && (
                      <span className="ctl">
                        <button onClick={(e) => { e.stopPropagation(); taskModal(t, 'hoje', gi) }}>✎</button>
                        <button onClick={(e) => { e.stopPropagation(); delTask('hoje', gi, ti) }}>✕</button>
                      </span>
                    )}
                  </div>
                ))}
                {edit && <button className="add sm" onClick={() => taskModal(null, 'hoje', gi)}>+ tarefa</button>}
              </div>
            ))}
          </div>
        </section>

        <footer>
          🎨 Hobbies · 1% todo dia · disciplina &amp; constância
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

async function loadHobbies() {
  const b = await api.get('/hobbies')
  if (!b || !b.data || !b.data.cs) {
    return api.put('/hobbies', { data: defaultHobbies() })
  }
  return b
}

export default function HobbiesPage() {
  useHobbiesCss()
  usePageMeta('🎨 Hobbies · Rian', '🎨')
  return <Gate load={loadHobbies}>{(d) => <HobbiesView initial={d} />}</Gate>
}