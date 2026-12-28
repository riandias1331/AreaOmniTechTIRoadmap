import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/roadmap.css?inline'
import useScopedCss from '../hooks/useScopedCss.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Gate from '../components/Gate.jsx'
import { api } from '../api/client.js'
import { defaultRoadmap, NODES } from '../data/roadmapDefaults.js'

/* ---------- utilidades ---------- */
const countDone = (phases) =>
  phases.reduce((acc, p) => acc + (p.s || []).reduce(
    (a, s) => a + s.i.filter((it) => it.d).length,
    0,
  ), 0)

const countTotal = (phases) =>
  phases.reduce((acc, p) => acc + (p.s || []).reduce((a, s) => a + s.i.length, 0), 0)

/* ---------- modal genérico ---------- */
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
          <button onClick={onClose}>Cancel</button>
          <button className="ok" onClick={() => onSave(v)}>Save</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- view ---------- */
function RoadmapView({ initial }) {
  const [phases, setPhases] = useState(initial?.rm || defaultRoadmap())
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

  const saveRoadmap = async (next) => {
    setSaving(true)
    try {
      await api.put('/roadmap', { rm: next })
      setPhases(next)
    } catch (e) {
      showToast(e.message || 'Erro ao salvar roadmap', true)
    } finally {
      setSaving(false)
    }
  }

  const commit = (next) => saveRoadmap(next)

  /* ----- mutações ----- */
  const toggleItem = (pi, si, ii) => {
    const next = phases.map((p, pIdx) => pIdx !== pi ? p : {
      ...p,
      s: p.s.map((s, sIdx) => sIdx !== si ? s : {
        ...s, i: s.i.map((it, iIdx) => iIdx !== ii ? it : { ...it, d: it.d ? 0 : 1 }),
      }),
    })
    commit(next)
  }

  const addPhase = () => setModal({
    title: 'New phase', fields: [
      { k: 't', l: 'Title' }, { k: 'w', l: 'Duration (e.g. 4 weeks)' },
    ], values: { t: '', w: '' },
    onSave: (v) => {
      if (!v.t.trim()) return
      setModal(null)
      commit([...phases, { t: v.t.trim(), w: v.w || '', o: 0, s: [] }])
    },
  })

  const editPhase = (pi) => setModal({
    title: 'Edit phase', fields: [
      { k: 't', l: 'Title', v: phases[pi].t }, { k: 'w', l: 'Duration', v: phases[pi].w },
    ], values: phases[pi],
    onSave: (v) => {
      setModal(null)
      commit(phases.map((p, i) => i !== pi ? p : { ...p, t: v.t.trim() || p.t, w: v.w || p.w }))
    },
  })

  const delPhase = (pi) => {
    if (!confirm('Delete this phase and all its sub-phases?')) return
    commit(phases.filter((_, i) => i !== pi))
  }

  const addSub = (pi) => setModal({
    title: 'New sub-phase', fields: [{ k: 't', l: 'Title' }], values: { t: '' },
    onSave: (v) => {
      if (!v.t.trim()) return
      setModal(null)
      commit(phases.map((p, i) => i !== pi ? p : { ...p, s: [...p.s, { t: v.t.trim(), i: [] }] }))
    },
  })

  const editSub = (pi, si) => setModal({
    title: 'Edit sub-phase', fields: [{ k: 't', l: 'Title' }], values: phases[pi].s[si],
    onSave: (v) => {
      setModal(null)
      commit(phases.map((p, pIdx) => pIdx !== pi ? p : {
        ...p, s: p.s.map((s, sIdx) => sIdx !== si ? s : { ...s, t: v.t.trim() || s.t }),
      }))
    },
  })

  const delSub = (pi, si) => {
    if (!confirm('Delete this sub-phase and all its items?')) return
    commit(phases.map((p, i) => i !== pi ? p : { ...p, s: p.s.filter((_, j) => j !== si) }))
  }

  const addItem = (pi, si) => setModal({
    title: 'New item', fields: [
      { k: 't', l: 'Text' }, { k: 'd', l: 'Done?', t: 'sel', v: '0', o: [['0', 'Pending'], ['1', 'Done']] },
    ], values: { t: '', d: '0' },
    onSave: (v) => {
      if (!v.t.trim()) return
      setModal(null)
      commit(phases.map((p, pIdx) => pIdx !== pi ? p : {
        ...p, s: p.s.map((s, sIdx) => sIdx !== si ? s : {
          ...s, i: [...s.i, { t: v.t.trim(), d: Number(v.d) || 0 }],
        }),
      }))
    },
  })

  const editItem = (pi, si, ii, it) => setModal({
    title: 'Edit item', fields: [
      { k: 't', l: 'Text', v: it.t }, { k: 'd', l: 'Done?', t: 'sel', v: it.d ? '1' : '0', o: [['0', 'Pending'], ['1', 'Done']] },
    ], values: { t: it.t, d: it.d ? '1' : '0' },
    onSave: (v) => {
      if (!v.t.trim()) return
      setModal(null)
      commit(phases.map((p, pIdx) => pIdx !== pi ? p : {
        ...p, s: p.s.map((s, sIdx) => sIdx !== si ? s : {
          ...s, i: s.i.map((x, iIdx) => iIdx !== ii ? x : { t: v.t.trim(), d: Number(v.d) || 0 }),
        }),
      }))
    },
  })

  const delItem = (pi, si, ii) => {
    if (!confirm('Delete this item?')) return
    commit(phases.map((p, pIdx) => pIdx !== pi ? p : {
      ...p, s: p.s.map((s, sIdx) => sIdx !== si ? s : { ...s, i: s.i.filter((_, x) => x !== ii) }),
    }))
  }

  const restore = () => {
    if (!confirm('Restore default roadmap? Your edits will be lost.')) return
    commit(defaultRoadmap())
  }

  /* ----- progresso ----- */
  const total = countTotal(phases)
  const done = countDone(phases)
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <>
      {/* ===== NAV (full-width, igual ao HTML) ===== */}
<nav>
  <div className="wrap">
    <Link to="/" className="back">← Hub</Link>
    <a href="#map" onClick={(e) => {
      e.preventDefault()
      document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' })
    }}>Map</a>
    <a href="#phases" onClick={(e) => {
      e.preventDefault()
      document.getElementById('phases')?.scrollIntoView({ behavior: 'smooth' })
    }}>Roadmap</a>
  </div>
</nav>

      {/* ===== CONTEÚDO ===== */}
      <div className="wrap">

        <header className="hero">
          <div className="badge">💻 AreaTIOmnitech · IT Learning Roadmap</div>
          <h1>AreaTIOmnitech</h1>
          <p>
            From mathematical foundations to full-stack, cloud, AI and career.
            A structured path with phases, checklists and a visual node map.
          </p>
          <div className="chips" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {['Math', 'Hardware', 'OS', 'Networking', 'DSA', 'Git', 'Front-End', 'Back-End', 'Databases', 'DevOps', 'Cloud', 'Security', 'AI', 'Mobile', 'Games', 'Desktop', 'Career']
              .map((c) => <span key={c} className="tag">{c}</span>)}
          </div>
        </header>

        <div className="stats">
          <div className="stat"><b>{pct}%</b><span>checklist done</span></div>
          <div className="stat"><b>{NODES.length}</b><span>nodes</span></div>
          <div className="stat"><b>{phases.length}</b><span>phases</span></div>
          <div className="stat"><b>2026</b><span>target</span></div>
        </div>

        <section id="map">
          <h2>🗺️ Map</h2>
          <p className="sub">All {NODES.length} nodes of the AreaTIOmnitech roadmap.</p>
          <div className="map-grid">
            {NODES.map((nd) => (
              <div className="node" key={nd.id}>
                <div className="top">
                  <span className="id">{nd.coord}</span>
                  <span className={`status ${nd.status}`}>{nd.status}</span>
                </div>
                <div className="icon">{nd.icon}</div>
                <h3>{nd.name}</h3>
                <p>{nd.desc}</p>
                <div className="tags">
                  {nd.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="phases">
          <h2>✅ Roadmap</h2>
          <p className="sub">Structured learning phases from foundations to career.</p>

          {phases.map((p, pi) => {
            const phaseTotal = (p.s || []).reduce((a, s) => a + s.i.length, 0)
            const phaseDone = (p.s || []).reduce((a, s) => a + s.i.filter((it) => it.d).length, 0)
            return (
              <div className="phase-block" key={pi}>
                <div className="phase-banner">
                  <span className="pbig">{p.num || `Phase ${pi}`}</span>
                  <h2>{p.t}</h2>
                  <span className="ptime">{p.w}</span>
                  {edit && (
                    <div className="ctl">
                      <button onClick={() => editPhase(pi)}>✎</button>
                      <button onClick={() => delPhase(pi)}>✕</button>
                    </div>
                  )}
                </div>
                <p className="phase-meta">
                  {phaseDone}/{phaseTotal} tasks · {p.s.length} sub-phases
                </p>

                <div className="phase-card">
                  {p.s.map((s, si) => (
                    <div key={si}>
                      <div className="subphase">
                        {s.t}
                        {edit && (
                          <div className="ctl">
                            <button onClick={() => editSub(pi, si)}>✎</button>
                            <button onClick={() => delSub(pi, si)}>✕</button>
                          </div>
                        )}
                      </div>
                      {s.i.map((it, ii) => (
                        <div
                          key={ii}
                          className={`task${it.d ? ' done' : ''}`}
                          onClick={() => !edit && toggleItem(pi, si, ii)}
                        >
                          <span className="box">{it.d ? '✓' : ''}</span>
                          <span>{it.t}</span>
                          {edit && (
                            <span className="ctl">
                              <button onClick={(e) => { e.stopPropagation(); editItem(pi, si, ii, it) }}>✎</button>
                              <button onClick={(e) => { e.stopPropagation(); delItem(pi, si, ii) }}>✕</button>
                            </span>
                          )}
                        </div>
                      ))}
                      {edit && (
                        <button className="add sm" onClick={() => addItem(pi, si)}>+ item</button>
                      )}
                    </div>
                  ))}
                  {edit && (
                    <button className="add" onClick={() => addSub(pi)}>+ sub-phase</button>
                  )}
                </div>
              </div>
            )
          })}

          {edit && (
            <button className="add" onClick={addPhase} style={{ marginTop: 16 }}>+ phase</button>
          )}
        </section>

        {/* ===== FOOTER (dentro do wrap, igual ao HTML) ===== */}
        <footer className="site-footer">
          <div className="wrap" style={{ padding: 0 }}>
            💻 AreaTIOmnitech · 1% todo dia · disciplina &amp; constância
            <br />
            <Link to="/">← Voltar ao Hub</Link>
          </div>
        </footer>
      </div>

      {/* ===== TOOLBAR FIXA ===== */}
      <div className="tool">
        {edit && <button onClick={restore}>↺ Restore</button>}
        <button className={edit ? 'on' : ''} onClick={() => setEdit((v) => !v)}>
          {edit ? '✓ Done editing' : '✏️ Edit'}
        </button>
      </div>

      {modal && <FModal {...modal} onClose={() => setModal(null)} />}

      <div className={`toast${toast ? ' show' : ''}${toast?.error ? ' error' : ''}`}>
        <i className={`fas ${toast?.error ? 'fa-exclamation-circle' : 'fa-check-circle'}`} />
        <span>{toast?.msg}</span>
      </div>

      {saving && <div className="saving">Saving…</div>}
    </>
  )
}

/* ---------- entrada ---------- */
async function loadRoadmap() {
  const DEFAULT_LEN = defaultRoadmap().length   // 14
  const b = await api.get('/roadmap')
  if (!b || !Array.isArray(b.rm) || b.rm.length < DEFAULT_LEN) {
    return api.put('/roadmap', { roadmap: defaultRoadmap(), rm: defaultRoadmap() })
  }
  return b
}

export default function Roadmap() {
  useScopedCss(css)
  usePageMeta('AreaTIOmnitech · IT Learning Roadmap', '💻')
  return <Gate load={loadRoadmap}>{(d) => <RoadmapView initial={d} />}</Gate>
}