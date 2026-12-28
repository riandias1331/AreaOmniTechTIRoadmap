import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import css from '../styles/roadmap.css?inline'
import useScopedCss from '../hooks/useScopedCss.js'
import usePageMeta from '../hooks/usePageMeta.js'
import useAutosave from '../hooks/useAutosave.js'
import Gate from '../components/Gate.jsx'
import SaveBadge from '../components/SaveBadge.jsx'
import { api } from '../api/client.js'
import { NODES, defaultRoadmap } from '../data/roadmapDefaults.js'

/* migra o roadmap salvo no localStorage da versão HTML (se existir no mesmo domínio) */
function legacyRoadmap() {
  try {
    const rm = JSON.parse(localStorage.getItem('omni-roadmap-v3-EN'))?.rm
    return Array.isArray(rm) && rm.length ? rm : null
  } catch { return null }
}

async function loadRoadmap() {
  const r = await api.get('/roadmap')
  if (r && Array.isArray(r.rm)) return r
  const rm = legacyRoadmap() || defaultRoadmap()
  await api.put('/roadmap', { rm })
  return { rm }
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const navTo = (id) => (e) => { e.preventDefault(); go(id) }

/* ---------- mapa de domínios ---------- */
function DomainMap() {
  const [q, setQ] = useState('')
  const [flt, setFlt] = useState('all')
  const list = useMemo(() => {
    const s = q.toLowerCase().trim()
    return NODES.filter((n) =>
      (flt === 'all' || n.status === flt) &&
      (!s || n.name.toLowerCase().includes(s) || n.desc.toLowerCase().includes(s) || n.tags.some((t) => t.toLowerCase().includes(s))))
  }, [q, flt])
  return (
    <>
      <section className="wrap" id="mapa">
        <div className="control-bar">
          <div className="search-box">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input type="text" placeholder="search domain, language, tool..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {[['all', 'ALL'], ['active', 'IN PROGRESS'], ['explore', 'EXPLORING'], ['queued', 'QUEUED']].map(([v, l]) => (
            <button key={v} className={'filter-chip' + (flt === v ? ' active' : '')} onClick={() => setFlt(v)}>{l}</button>
          ))}
        </div>
      </section>
      <section className="map-section wrap">
        <div className="map-head">
          <h2>// domains — areatiomnitech.map</h2>
          <p className="map-count">{list.length} of {NODES.length} nodes visible</p>
        </div>
        <div className="node-grid">
          {list.map((n) => (
            <div className="node" key={n.id}>
              <div className="node-top"><span className="node-coord">{n.coord}</span><span className={`node-status status-${n.status}`}>{n.status}</span></div>
              <div className="node-icon">{n.icon}</div>
              <div className="node-name">{n.name}</div>
              <div className="node-desc">{n.desc}</div>
              <div className="node-tags">{n.tags.map((t) => <span className="node-tag" key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap">
        <div className="legend-band">
          <div className="legend-item"><div className="legend-swatch" style={{ background: 'var(--green)' }} />IN PROGRESS — active use or study</div>
          <div className="legend-item"><div className="legend-swatch" style={{ background: 'var(--amber)' }} />EXPLORING — first steps</div>
          <div className="legend-item"><div className="legend-swatch" style={{ background: 'var(--text-faint)' }} />QUEUED — not started yet</div>
        </div>
      </section>
    </>
  )
}

/* ---------- roadmap editável ---------- */
function RoadmapEditor({ initial }) {
  const [rm, setRm] = useState(initial)
  const status = useAutosave(rm, (v) => api.put('/roadmap', { rm: v }))
  const [edit, setEdit] = useState(false)
  const [q, setQ] = useState('')
  const [f, setF] = useState('all')
  const [msg, setMsg] = useState('')
  const [canUndo, setCanUndo] = useState(false)
  const prev = useRef(null)
  const newItem = useRef({}) // texto dos campos "novo item" por sub-fase

  const say = (m) => { setMsg(m); setTimeout(() => setMsg((x) => (x === m ? '' : x)), 3200) }
  /** altera uma cópia profunda; snap=true guarda o estado anterior para o "Undo" */
  const mutate = (fn, { snap = true, say: m } = {}) => {
    if (snap) { prev.current = JSON.stringify(rm); setCanUndo(true) }
    setRm((cur) => { const n = structuredClone(cur); fn(n); return n })
    if (m) say(m)
  }
  const move = (arr, from, to) => {
    if (to < 0 || to >= arr.length) return
    const [x] = arr.splice(from, 1)
    arr.splice(to, 0, x)
  }
  const undo = () => {
    if (!prev.current) return
    setRm(JSON.parse(prev.current)); prev.current = null; setCanUndo(false); say('Undone.')
  }

  const s = q.toLowerCase().trim()
  const filtering = !!s || f !== 'all'
  let total = 0, done = 0, phasesDone = 0, subCount = 0
  const phases = rm.map((ph, pi) => {
    let pDone = 0, pTotal = 0
    const subs = ph.s.map((sc, si) => {
      subCount++
      const items = sc.i.map((it, ii) => {
        pTotal++; total++
        if (it.d) { pDone++; done++ }
        const show = (!s || it.t.toLowerCase().includes(s) || sc.t.toLowerCase().includes(s) || ph.t.toLowerCase().includes(s)) &&
          (f === 'all' || (f === 'done' && it.d) || (f === 'todo' && !it.d))
        if (!show && filtering) return null
        return (
          <li key={ii} className={it.d ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={!!it.d} disabled={edit} onChange={(e) => mutate((n) => { n[pi].s[si].i[ii].d = e.target.checked ? 1 : 0 }, { snap: false })} />
              {edit
                ? <input className="edit-input" value={it.t} onChange={(e) => mutate((n) => { n[pi].s[si].i[ii].t = e.target.value }, { snap: false })} />
                : <span>{it.t}</span>}
            </label>
            {edit && (
              <div className="edit-btns">
                <button title="Move up" onClick={() => mutate((n) => move(n[pi].s[si].i, ii, ii - 1))}>↑</button>
                <button title="Move down" onClick={() => mutate((n) => move(n[pi].s[si].i, ii, ii + 1))}>↓</button>
                <button className="del" title="Delete" onClick={() => mutate((n) => n[pi].s[si].i.splice(ii, 1), { say: 'Item removed.' })}>✕</button>
              </div>
            )}
          </li>
        )
      })
      if (filtering && !items.some(Boolean) && !sc.t.toLowerCase().includes(s) && !ph.t.toLowerCase().includes(s)) return null
      const addItem = () => {
        const key = `${pi}.${si}`, v = (newItem.current[key] || '').trim()
        if (!v) return
        newItem.current[key] = ''
        mutate((n) => n[pi].s[si].i.push({ t: v, d: 0 }), { say: 'Item added.' })
      }
      return (
        <div className="sub" key={si}>
          <div className="sub-head">
            {edit
              ? <input className="edit-input" style={{ flex: 1 }} value={sc.t} onChange={(e) => mutate((n) => { n[pi].s[si].t = e.target.value }, { snap: false })} />
              : <h3>{sc.t}</h3>}
            {edit && (
              <div className="edit-btns">
                <button title="Move sub-phase up" onClick={() => mutate((n) => move(n[pi].s, si, si - 1))}>↑</button>
                <button title="Move sub-phase down" onClick={() => mutate((n) => move(n[pi].s, si, si + 1))}>↓</button>
                <button className="del" title="Delete sub-phase" onClick={() => mutate((n) => n[pi].s.splice(si, 1), { say: 'Sub-phase removed.' })}>✕</button>
              </div>
            )}
          </div>
          <ul className="ck">{items}</ul>
          {edit && (
            <div className="add-row">
              <input key={`${pi}.${si}.${sc.i.length}`} placeholder="New checklist item..."
                onChange={(e) => { newItem.current[`${pi}.${si}`] = e.target.value }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addItem(); e.currentTarget.value = '' } }} />
              <button onClick={addItem}>+ Item</button>
            </div>
          )}
        </div>
      )
    })
    if (pTotal > 0 && pDone === pTotal) phasesDone++
    const pct = pTotal ? Math.round((pDone / pTotal) * 100) : 0
    return (
      <details key={pi} className={'ph' + (pct === 100 ? ' full' : '')} open={!!ph.o || filtering}
        onToggle={(e) => {
          if (filtering) return
          const o = e.currentTarget.open ? 1 : 0
          if ((ph.o || 0) !== o) mutate((n) => { n[pi].o = o }, { snap: false })
        }}>
        <summary>
          <div>
            {edit
              ? <input className="edit-input" value={ph.t} onClick={(e) => e.stopPropagation()} onChange={(e) => mutate((n) => { n[pi].t = e.target.value }, { snap: false })} />
              : <strong>{ph.t}</strong>}
            <em>{ph.w || ''}</em>
          </div>
          <span className="ph-cnt">{pDone}/{pTotal}</span>
          <span className="rm-bar"><b style={{ width: pct + '%' }} /></span>
        </summary>
        <div className="ph-body">
          {edit && (
            <div className="edit-btns" style={{ marginBottom: 10 }}>
              <button title="Move phase up" onClick={() => mutate((n) => move(n, pi, pi - 1))}>↑ Phase</button>
              <button title="Move phase down" onClick={() => mutate((n) => move(n, pi, pi + 1))}>↓ Phase</button>
              <button className="del" onClick={() => mutate((n) => n.splice(pi, 1), { say: 'Phase removed.' })}>Delete Phase</button>
            </div>
          )}
          {subs}
          {edit && <div className="phase-actions"><button onClick={() => mutate((n) => { n[pi].s.push({ t: 'New Sub-phase', i: [] }); n[pi].o = 1 }, { say: 'Sub-phase added. Rename it.' })}>+ Add Sub-phase</button></div>}
        </div>
      </details>
    )
  })

  const overall = total ? Math.round((done / total) * 100) : 0
  const toggleTheme = () => { document.body.style.filter = document.body.style.filter ? '' : 'invert(0.92) hue-rotate(180deg)' }

  return (
    <section id="roadmap">
      <div className="rm-inner">
        <div className="rm-header">
          <h1>AreaTIOmnitech Roadmap 2027<small>Track phases, sub-phases, checklists and study progress</small></h1>
          <button title="Toggle theme" onClick={toggleTheme}>Theme</button>
        </div>
        <div className="rm-stats">
          <div className={'rm-card' + (overall === 100 ? ' full' : '')}><b>{overall}%</b><span>Overall progress</span><span className="rm-bar"><b style={{ width: overall + '%' }} /></span></div>
          <div className="rm-card"><b>{done}</b><span>Tasks completed</span></div>
          <div className="rm-card"><b>{phasesDone}</b><span>Phases completed</span></div>
          <div className="rm-card"><b>{subCount}</b><span>Sub-phases</span></div>
        </div>
        <div className="rm-ctl">
          <input type="search" placeholder="Search topic (docker, jwt, react...)" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={f} onChange={(e) => setF(e.target.value)}>
            <option value="all">All</option><option value="todo">Pending</option><option value="done">Completed</option>
          </select>
          <button onClick={() => mutate((n) => n.forEach((p) => { p.o = 1 }), { snap: false })}>Expand</button>
          <button onClick={() => mutate((n) => n.forEach((p) => { p.o = 0 }), { snap: false })}>Collapse</button>
          <button className={edit ? 'active' : ''} onClick={() => { setEdit(!edit); say(!edit ? 'Edit mode ON — reorder, rename, add or delete.' : 'Edit mode OFF') }}>Edit roadmap</button>
          {canUndo && <button onClick={undo}>↩ Undo</button>}
        </div>
        <p className="rm-msg" role="status">{msg}</p>
        <div>{phases}</div>
        {edit && <div className="phase-actions" style={{ marginTop: 18 }}><button onClick={() => mutate((n) => n.push({ t: 'New Phase', w: '', o: 1, s: [] }), { say: 'Phase added. Rename it.' })}>+ Add New Phase</button></div>}
      </div>
      <SaveBadge status={status} />
    </section>
  )
}

export default function Roadmap() {
  useScopedCss(css)
  usePageMeta('AreaTIOmnitech — Domain Map & Roadmap', '💻', '#0a0e14')
  return (
    <>
      <div className="hud-grid" aria-hidden="true" />
      <div className="scan-line" aria-hidden="true" />
      <header>
        <div className="header-inner">
          <div className="brand"><span className="brand-name"><strong>AreaTIOmnitech</strong> / domain map</span></div>
          <nav>
            <div className="nav-links">
              <Link to="/">Home</Link>
              <a href="#mapa" onClick={navTo('mapa')}>Map</a>
              <a href="#roadmap" onClick={navTo('roadmap')}>Roadmap</a>
            </div>
            <div className="nav-status"><span className="dot-live" /> system online</div>
          </nav>
        </div>
      </header>

      <section className="hero wrap">
        <p className="hero-eyebrow">Personal dashboard · Rian / Regidsoft</p>
        <h1 className="hero-title"><span className="accent">17</span> IT territories.<br /><span className="dim">One map to navigate them all.</span></h1>
        <p className="hero-sub">AreaTIOmnitech brings together everything you're building — from bit to deploy, from circuit to AI model. It's not one area of IT. It's all of them.</p>
        <div className="hero-meta">
          <div className="meta-item"><div className="meta-num">17</div><div className="meta-label">mapped domains</div></div>
          <div className="meta-item"><div className="meta-num">60+</div><div className="meta-label">technologies tracked</div></div>
          <div className="meta-item"><div className="meta-num">∞</div><div className="meta-label">years of journey</div></div>
        </div>
      </section>

      <DomainMap />
      <Gate load={loadRoadmap}>{(d) => <RoadmapEditor initial={d.rm} />}</Gate>

      <footer className="wrap">
        <span className="footer-text">areatiomnitech · MongoDB persistence</span>
        <span className="footer-text">map + interactive roadmap</span>
      </footer>
    </>
  )
}
