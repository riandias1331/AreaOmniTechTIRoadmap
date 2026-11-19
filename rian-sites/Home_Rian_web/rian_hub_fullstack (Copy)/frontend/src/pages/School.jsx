import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/school.css?inline'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { defaultSchool } from '../data/schoolDefaults.js'

// normaliza tarefas [texto,feito] -> {t,d}
const normTask = (t) => (Array.isArray(t) ? { t: t[0], d: !!t[1] } : t)
const norm = (d) => {
  d.phases.forEach((p) => {
    if (p.tasks) p.tasks = p.tasks.map(normTask)
    if (p.subs) p.subs.forEach((s) => { s.tasks = s.tasks.map(normTask) })
  })
  return d
}

const NAV = [['Mapa', 'map'], ['Disciplinas', 'phases'], ['Checklists', 'checklist']]
const STATUS_OPTS = [['0', 'Pendente'], ['1', 'Concluída']]

const lvlClass = (name) => {
  const n = (name || '').toLowerCase()
  if (n.includes('básic') || n.includes('basic')) return 'b'
  if (n.includes('intermed')) return 'i'
  if (n.includes('avanç') || n.includes('avanc')) return 'a'
  return ''
}

/* injeta o CSS enquanto a página está montada */
function useSchoolCss() {
  useEffect(() => {
    if (document.getElementById('school-css')) return
    const style = document.createElement('style')
    style.id = 'school-css'
    style.textContent = css
    document.head.appendChild(style)
    return () => {
      const el = document.getElementById('school-css')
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

function SchoolView({ initial }) {
  const [data, setData] = useState(() => norm(structuredClone(initial?.data || defaultSchool())))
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

  // salva de forma otimista; volta ao estado anterior se a API falhar
  const commit = async (next) => {
    const prev = data
    setData(next)
    setSaving(true)
    try {
      await api.put('/school', { data: next })
    } catch (e) {
      setData(prev)
      showToast(e.message || 'Erro ao salvar', true)
    } finally {
      setSaving(false)
    }
  }
  // clona, aplica a mutação e salva
  const mutate = (fn) => {
    const next = structuredClone(data)
    fn(next)
    commit(next)
  }

  /* ---------- progresso ---------- */
  let total = 0
  let done = 0
  data.phases.forEach((p) => {
    const count = (t) => { total++; if (t.d) done++ }
    if (p.tasks) p.tasks.forEach(count)
    if (p.subs) p.subs.forEach((s) => s.tasks.forEach(count))
  })
  const pct = total ? Math.round((done / total) * 100) : 0

  /* ---------- helpers genéricos ---------- */
  const ctl = (onEdit, onDel) => (
    <span className="ctl">
      <button onClick={(e) => { e.stopPropagation(); onEdit() }}>✎</button>
      <button onClick={(e) => { e.stopPropagation(); onDel() }}>✕</button>
    </span>
  )
  const del = (get, i, msg = 'Excluir este item?') => {
    if (!confirm(msg)) return
    mutate((d) => { get(d).splice(i, 1) })
  }

  /* ---------- tarefas ---------- */
  const taskGet = (pi, si) => (si == null
    ? (d) => d.phases[pi].tasks
    : (d) => d.phases[pi].subs[si].tasks)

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
          <span>{t.t}</span>
          {edit && ctl(() => taskModal(t, get, i), () => del(get, i))}
        </div>
      ))}
      {edit && <button className="add sm" onClick={() => taskModal(null, get)}>+ tarefa</button>}
    </>
  )

  /* ---------- disciplinas e níveis ---------- */
  const phasesGet = (d) => d.phases

  const editPhase = (p, pi) => setModal({
    title: 'Editar disciplina',
    fields: [
      { k: 'num', l: 'Nome curto', v: p.num },
      { k: 'title', l: 'Título', v: p.title },
      { k: 'time', l: 'Subtítulo', v: p.time },
      { k: 'icon', l: 'Ícone (emoji)', v: p.icon },
    ],
    onSave: (v) => { setModal(null); mutate((d) => Object.assign(d.phases[pi], v)) },
  })

  const subModal = (s, pi, si) => setModal({
    title: s ? 'Editar nível' : 'Novo nível',
    fields: [{ k: 'name', l: 'Nome do nível', v: s?.name }],
    onSave: (v) => {
      setModal(null)
      if (!v.name.trim()) return
      mutate((d) => {
        const p = d.phases[pi]
        if (!p.subs) p.subs = []
        if (s) p.subs[si].name = v.name
        else p.subs.push({ name: v.name, tasks: [] })
      })
    },
  })

  const subLabel = (name) => (lvlClass(name)
    ? <span className={`lvl ${lvlClass(name)}`}>{name}</span>
    : name)

  /* ---------- ferramentas ---------- */
  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }))
    a.download = 'escola-roadmap.json'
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
        if (!x.phases || !x.nodes) throw new Error('invalid')
        commit(norm(x))
      } catch {
        alert('Arquivo inválido.')
      }
    }
    r.readAsText(f)
  }
  const restore = () => {
    if (!confirm('Restaurar conteúdo original? Suas edições serão perdidas.')) return
    commit(norm(structuredClone(defaultSchool())))
  }
  const clearAll = () => {
    if (!confirm('Apagar TODAS as tarefas de todos os níveis? (mantém a estrutura)')) return
    mutate((d) => {
      d.phases.forEach((p) => {
        if (p.subs) p.subs.forEach((s) => { s.tasks = [] })
        if (p.tasks) p.tasks = []
      })
    })
  }

  return (
    <div className="sc-page">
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
        </header>

        <div className="stats" id="stats">
          {data.stats.map((s, i) => (
            <div className="stat" key={i}>
              <b>{s.auto ? `${pct}%` : s.v}</b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>

        {/* ===== MAPA ===== */}
        <section id="map">
          <h2>🗺️ Mapa</h2>
          <p className="sub">Visão geral das matérias e níveis.</p>
          <div className="grid" id="mapGrid">
            {data.nodes.map((nd) => (
              <div className="node" key={nd.id}>
                <div className="top">
                  <span className="id">{nd.id}</span>
                  <span className={`status ${nd.status}`}>{nd.status}</span>
                </div>
                <div className="icon">{nd.icon}</div>
                <h3>{nd.title}</h3>
                <p>{nd.desc}</p>
                <div className="tags">
                  {nd.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== DISCIPLINAS ===== */}
        <section id="phases">
          <h2>📚 Disciplinas</h2>
          <p className="sub">Roadmap de cada matéria: básico, intermediário e avançado.</p>
          <div id="phasesBox">
            {data.phases.map((p, pi) => (
              <div className="disc-block" key={pi}>
                <div className="disc-header">
                  <span className="disc-icon">{p.icon || '📘'}</span>
                  <h2>{p.title}</h2>
                  <span className="disc-time">{p.time}</span>
                  {edit && ctl(() => editPhase(p, pi), () => del(phasesGet, pi))}
                </div>
                <p className="disc-sub">{p.num} · {p.subs ? p.subs.length : 0} níveis</p>
                {p.tasks && <div>{taskList(taskGet(pi, null), p.tasks)}</div>}
                {p.subs && p.subs.map((s, si) => (
                  <div key={si}>
                    <div className="subphase">
                      {subLabel(s.name)}
                      {edit && ctl(
                        () => subModal(s, pi, si),
                        () => del((d) => d.phases[pi].subs, si, 'Excluir este nível e todas as tarefas?'),
                      )}
                    </div>
                    <div>{taskList(taskGet(pi, si), s.tasks)}</div>
                  </div>
                ))}
                {edit && <button className="add sm" onClick={() => subModal(null, pi)}>+ nível</button>}
              </div>
            ))}
          </div>
        </section>

        {/* ===== CHECKLISTS ===== */}
        <section id="checklist">
          <h2>✅ Checklists</h2>
          <p className="sub">Tarefas detalhadas por nível. Clique para marcar.</p>
          <div id="checklistBox">
            {data.phases.map((p, pi) => (
              <div className="disc-block" key={pi}>
                <div className="disc-header">
                  <span className="disc-icon">{p.icon || '📘'}</span>
                  <h2>{p.title}</h2>
                  <span className="disc-time">{p.time}</span>
                </div>
                <p className="disc-sub">{p.num}</p>
                {p.tasks && p.tasks.length > 0 && (
                  <div className="phase-card">
                    <div>{taskList(taskGet(pi, null), p.tasks)}</div>
                  </div>
                )}
                {p.subs && p.subs.map((s, si) => (
                  <div className="phase-card" key={si}>
                    <div className="subphase">{subLabel(s.name)}</div>
                    <div>{taskList(taskGet(pi, si), s.tasks)}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer>
        <div className="wrap">
          🎓 Escola · 1% todo dia · disciplina &amp; constância
          <br />
          <Link to="/">← Voltar ao Hub</Link>
        </div>
      </footer>

      <div className="tool" id="tool">
        {edit && <button onClick={exportJson}>⬇ Exportar</button>}
        {edit && <button onClick={() => fileRef.current?.click()}>⬆ Importar</button>}
        {edit && <button onClick={restore}>↺ Restaurar</button>}
        {edit && <button onClick={clearAll}>🗑 Limpar tudo</button>}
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

async function loadSchool() {
  const b = await api.get('/school')
  if (!b || !b.data || !b.data.phases || !b.data.nodes) {
    return api.put('/school', { data: defaultSchool() })
  }
  return b
}

export default function SchoolPage() {
  useSchoolCss()
  usePageMeta('🎓 Escola · Roadmaps', '🎓')
  return <Gate load={loadSchool}>{(d) => <SchoolView initial={d} />}</Gate>
}