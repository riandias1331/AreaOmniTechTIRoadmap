import { useCallback, useEffect, useRef, useState } from 'react'
import { defaultConcursos } from '../data/concursosDefaults'
import concursosCss from '../styles/concursos.css?raw'

const COL = [
  ['#d97b8f', 'Rosa'],
  ['#e8b86b', 'Dourado'],
  ['#4f9e7a', 'Verde'],
  ['#7fa9d0', 'Azul'],
  ['#a78bda', 'Roxo'],
]

const API = '/api/concursos'

function useConcursosCss() {
  useEffect(() => {
    let el = document.getElementById('concursos-css')
    if (!el) {
      el = document.createElement('style')
      el.id = 'concursos-css'
      document.head.appendChild(el)
    }
    el.textContent = concursosCss
    return () => {
      const n = document.getElementById('concursos-css')
      if (n) n.remove()
    }
  }, [])
}

const lines = (s) =>
  String(s || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)
const csv = (s) =>
  String(s || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)

function Modal({ title, fields, onOk, onClose }) {
  const [vals, setVals] = useState(() => {
    const o = {}
    fields.forEach((f) => {
      o[f.k] = f.v == null ? '' : f.v
    })
    return o
  })
  const set = (k, v) => setVals((p) => ({ ...p, [k]: v }))

  return (
    <div className="ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="md">
        <h3>{title}</h3>
        {fields.map((f) => (
          <div key={f.k}>
            <label>{f.l}</label>
            {f.t === 'area' ? (
              <textarea value={vals[f.k]} onChange={(e) => set(f.k, e.target.value)} />
            ) : f.t === 'sel' ? (
              <select value={vals[f.k]} onChange={(e) => set(f.k, e.target.value)}>
                {f.o.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            ) : (
              <input value={vals[f.k]} onChange={(e) => set(f.k, e.target.value)} />
            )}
          </div>
        ))}
        <div className="row">
          <button type="button" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="ok" onClick={() => onOk(vals)}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  )
}

function Ctl({ onUp, onDown, onEdit, onDel }) {
  return (
    <span className="ctl" onClick={(e) => e.stopPropagation()}>
      <button type="button" onClick={onUp} title="Subir">
        ↑
      </button>
      <button type="button" onClick={onDown} title="Descer">
        ↓
      </button>
      <button type="button" onClick={onEdit} title="Editar">
        ✎
      </button>
      <button type="button" onClick={onDel} title="Excluir">
        ✕
      </button>
    </span>
  )
}

export default function Concursos() {
  useConcursosCss()

  const [D, setD] = useState(null)
  const [edit, setEdit] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [modal, setModal] = useState(null)
  const fileRef = useRef(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const r = await fetch(API)
        if (!r.ok) throw new Error('fetch')
        const j = await r.json()
        if (!cancelled) setD(j?.data && typeof j.data === 'object' ? j.data : defaultConcursos())
      } catch {
        if (!cancelled) setD(defaultConcursos())
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const mutate = useCallback(
    async (next) => {
      setSaving(true)
      try {
        const r = await fetch(API, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: next }),
        })
        if (!r.ok) throw new Error('save')
        const j = await r.json()
        if (j?.data) setD(j.data)
        showToast('Salvo')
      } catch {
        showToast('Erro ao salvar')
        try {
          const r = await fetch(API)
          if (r.ok) {
            const j = await r.json()
            if (j?.data) setD(j.data)
          }
        } catch {
          /* ignore */
        }
      } finally {
        setSaving(false)
      }
    },
    [showToast],
  )

  const commit = useCallback(
    (fn) => {
      setD((prev) => {
        const next = typeof fn === 'function' ? fn(structuredClone(prev)) : fn
        mutate(next)
        return next
      })
    },
    [mutate],
  )

  const mv = (arr, i, d) => {
    const j = i + d
    if (j < 0 || j >= arr.length) return
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }

  const openModal = (cfg) => setModal(cfg)
  const closeModal = () => setModal(null)

  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 2)], { type: 'application/json' }))
    a.download = 'concursos-dados.json'
    a.click()
  }

  const importJson = (file) => {
    if (!file) return
    const r = new FileReader()
    r.onload = () => {
      try {
        const x = JSON.parse(r.result)
        if (!x.cs || !x.ck) throw new Error('shape')
        commit(x)
        showToast('Importado')
      } catch {
        showToast('Arquivo inválido')
      }
    }
    r.readAsText(file)
  }

  const restore = () => {
    if (!confirm('Voltar ao conteúdo original? Suas edições serão perdidas.')) return
    commit(defaultConcursos())
    showToast('Restaurado')
  }

  const progress = (() => {
    if (!D) return 0
    let n = 0
    let d = 0
    const cnt = (t) => {
      n++
      if (t.d) d++
    }
    Object.values(D.ck || {}).forEach((s) => s.groups?.forEach((g) => g.tasks?.forEach(cnt)))
    return n ? Math.round((d / n) * 100) : 0
  })()

  const secHead = (sec, onEditTitle) => (
    <div className="sh">
      <h2>
        {sec.t}
        {edit && (
          <button type="button" className="mini" onClick={onEditTitle}>
            ✎
          </button>
        )}
      </h2>
      <p className="sub">{sec.s}</p>
    </div>
  )

  const cardSection = (id) => {
    const sec = D.cs[id]
    if (!sec) return null
    return (
      <section id={id} key={id}>
        {secHead(sec, () =>
          openModal({
            title: 'Editar título',
            fields: [
              { k: 't', l: 'Título', v: sec.t },
              { k: 's', l: 'Subtítulo', v: sec.s },
            ],
            onOk: (v) =>
              commit((d) => {
                Object.assign(d.cs[id], v)
                return d
              }),
          }),
        )}
        <div className="grid">
          {sec.cards.map((c, i) => (
            <div className="card" key={i}>
              {edit && (
                <Ctl
                  onUp={() =>
                    commit((d) => {
                      mv(d.cs[id].cards, i, -1)
                      return d
                    })
                  }
                  onDown={() =>
                    commit((d) => {
                      mv(d.cs[id].cards, i, 1)
                      return d
                    })
                  }
                  onEdit={() =>
                    openModal({
                      title: 'Editar card',
                      fields: [
                        { k: 'e', l: 'Emoji', v: c.e || '⭐' },
                        { k: 't', l: 'Título', v: c.t },
                        { k: 'p', l: 'Texto', t: 'area', v: c.p || '' },
                        { k: 'u', l: 'Link (opcional, https://...)', v: c.u || '' },
                        { k: 'l', l: 'Lista (um item por linha)', t: 'area', v: (c.l || []).join('\n') },
                        { k: 'c', l: 'Etiquetas (separadas por vírgula)', v: (c.c || []).join(', ') },
                        {
                          k: 'cc',
                          l: 'Cor das etiquetas',
                          t: 'sel',
                          v: c.cc || '',
                          o: [
                            ['', 'Azul'],
                            ['g', 'Dourado'],
                            ['p', 'Roxo'],
                          ],
                        },
                      ],
                      onOk: (v) =>
                        commit((d) => {
                          Object.assign(d.cs[id].cards[i], {
                            e: v.e,
                            t: v.t,
                            p: v.p || undefined,
                            u: v.u.trim() || undefined,
                            l: lines(v.l),
                            c: csv(v.c),
                            cc: v.cc || undefined,
                          })
                          return d
                        }),
                    })
                  }
                  onDel={() => {
                    if (!confirm('Excluir este item?')) return
                    commit((d) => {
                      d.cs[id].cards.splice(i, 1)
                      return d
                    })
                  }}
                />
              )}
              <div className="e">{c.e}</div>
              <h3>
                {c.u && /^https?:/.test(c.u) ? (
                  <a href={c.u} target="_blank" rel="noopener noreferrer">
                    {c.t} ↗
                  </a>
                ) : (
                  c.t
                )}
              </h3>
              {c.p && <p>{c.p}</p>}
              {c.l?.length > 0 && (
                <ul>
                  {c.l.map((x, j) => (
                    <li key={j}>{x}</li>
                  ))}
                </ul>
              )}
              {c.c?.length > 0 && (
                <div className="chips l">
                  {c.c.map((x, j) => (
                    <span className={`chip ${c.cc || ''}`} key={j}>
                      {x}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {edit && (
          <button
            type="button"
            className="add"
            onClick={() =>
              openModal({
                title: 'Novo card',
                fields: [
                  { k: 'e', l: 'Emoji', v: '⭐' },
                  { k: 't', l: 'Título', v: '' },
                  { k: 'p', l: 'Texto', t: 'area', v: '' },
                  { k: 'u', l: 'Link (opcional, https://...)', v: '' },
                  { k: 'l', l: 'Lista (um item por linha)', t: 'area', v: '' },
                  { k: 'c', l: 'Etiquetas (separadas por vírgula)', v: '' },
                  {
                    k: 'cc',
                    l: 'Cor das etiquetas',
                    t: 'sel',
                    v: '',
                    o: [
                      ['', 'Azul'],
                      ['g', 'Dourado'],
                      ['p', 'Roxo'],
                    ],
                  },
                ],
                onOk: (v) =>
                  commit((d) => {
                    d.cs[id].cards.push({
                      e: v.e,
                      t: v.t,
                      p: v.p || undefined,
                      u: v.u.trim() || undefined,
                      l: lines(v.l),
                      c: csv(v.c),
                      cc: v.cc || undefined,
                    })
                    return d
                  }),
              })
            }
          >
            + Adicionar card
          </button>
        )}
      </section>
    )
  }

  const taskList = (arr, pathFn) => (
    <>
      {arr.map((t, i) => (
        <div
          className={`task${t.d ? ' done' : ''}`}
          key={i}
          onClick={() =>
            commit((d) => {
              const list = pathFn(d)
              list[i].d = list[i].d ? 0 : 1
              return d
            })
          }
        >
          <span className="box">{t.d ? '✓' : ''}</span>
          <span className="tx">{t.t}</span>
          {edit && (
            <Ctl
              onUp={() =>
                commit((d) => {
                  mv(pathFn(d), i, -1)
                  return d
                })
              }
              onDown={() =>
                commit((d) => {
                  mv(pathFn(d), i, 1)
                  return d
                })
              }
              onEdit={() =>
                openModal({
                  title: 'Editar tarefa',
                  fields: [
                    { k: 't', l: 'Texto', v: t.t },
                    {
                      k: 'd',
                      l: 'Status',
                      t: 'sel',
                      v: t.d ? '1' : '0',
                      o: [
                        ['0', 'Pendente'],
                        ['1', 'Concluída'],
                      ],
                    },
                  ],
                  onOk: (v) => {
                    if (!v.t.trim()) return
                    commit((d) => {
                      Object.assign(pathFn(d)[i], { t: v.t.trim(), d: v.d === '1' ? 1 : 0 })
                      return d
                    })
                  },
                })
              }
              onDel={() => {
                if (!confirm('Excluir este item?')) return
                commit((d) => {
                  pathFn(d).splice(i, 1)
                  return d
                })
              }}
            />
          )}
        </div>
      ))}
      {edit && (
        <button
          type="button"
          className="add sm"
          onClick={() =>
            openModal({
              title: 'Nova tarefa',
              fields: [
                { k: 't', l: 'Texto', v: '' },
                {
                  k: 'd',
                  l: 'Status',
                  t: 'sel',
                  v: '0',
                  o: [
                    ['0', 'Pendente'],
                    ['1', 'Concluída'],
                  ],
                },
              ],
              onOk: (v) => {
                if (!v.t.trim()) return
                commit((d) => {
                  pathFn(d).push({ t: v.t.trim(), d: v.d === '1' ? 1 : 0 })
                  return d
                })
              },
            })
          }
        >
          + tarefa
        </button>
      )}
    </>
  )

  const checkSection = (id) => {
    const S = D.ck[id]
    if (!S) return null
    return (
      <section id={id} key={id}>
        {secHead(S, () =>
          openModal({
            title: 'Editar título',
            fields: [
              { k: 't', l: 'Título', v: S.t },
              { k: 's', l: 'Subtítulo', v: S.s },
            ],
            onOk: (v) =>
              commit((d) => {
                Object.assign(d.ck[id], v)
                return d
              }),
          }),
        )}
        <div className="two">
          {S.groups.map((g, i) => (
            <div className="card pri" key={i}>
              {edit && (
                <Ctl
                  onUp={() =>
                    commit((d) => {
                      mv(d.ck[id].groups, i, -1)
                      return d
                    })
                  }
                  onDown={() =>
                    commit((d) => {
                      mv(d.ck[id].groups, i, 1)
                      return d
                    })
                  }
                  onEdit={() =>
                    openModal({
                      title: 'Editar grupo',
                      fields: [
                        { k: 'n', l: 'Nome', v: g.n },
                        { k: 'c', l: 'Cor', t: 'sel', v: g.c, o: COL },
                      ],
                      onOk: (v) =>
                        commit((d) => {
                          Object.assign(d.ck[id].groups[i], v)
                          return d
                        }),
                    })
                  }
                  onDel={() => {
                    if (!confirm('Excluir este item?')) return
                    commit((d) => {
                      d.ck[id].groups.splice(i, 1)
                      return d
                    })
                  }}
                />
              )}
              <h3>
                <i className="dot" style={{ background: g.c }} />
                {g.n}
              </h3>
              {taskList(g.tasks, (d) => d.ck[id].groups[i].tasks)}
            </div>
          ))}
        </div>
        {edit && (
          <button
            type="button"
            className="add"
            onClick={() =>
              openModal({
                title: 'Novo grupo',
                fields: [
                  { k: 'n', l: 'Nome', v: '' },
                  { k: 'c', l: 'Cor', t: 'sel', v: '#7fa9d0', o: COL },
                ],
                onOk: (v) =>
                  commit((d) => {
                    d.ck[id].groups.push({ n: v.n, c: v.c, tasks: [] })
                    return d
                  }),
              })
            }
          >
            + Adicionar grupo
          </button>
        )}
      </section>
    )
  }

  if (!D) {
    return (
      <div className="loading">
        <div>Carregando Concursos…</div>
      </div>
    )
  }

  const H = D.hero
  const Q = D.quote

  return (
    <div className={saving ? 'saving' : undefined}>
      <nav>
        <div className="wrap">
          <a className="back" href="./Hub.html">
            ← Hub
          </a>
          <a href="#bh">BH</a>
          <a href="#ti">TI</a>
          <a href="#policia">PF &amp; PRF</a>
          <a href="#salarios">Salários</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#taf">TAF</a>
          <a href="#checklist">Checklist</a>
        </div>
      </nav>

      <div className="wrap">
        <header className="hero" id="hero">
          <div className="badge">{H.badge}</div>
          <h1>{H.name}</h1>
          <p>{H.tag}</p>
          <div className="chips">
            {H.chips.map((c) => (
              <span className="chip" key={c}>
                {c}
              </span>
            ))}
          </div>
          {edit && (
            <button
              type="button"
              className="add"
              onClick={() =>
                openModal({
                  title: 'Editar topo',
                  fields: [
                    { k: 'badge', l: 'Selo', v: H.badge },
                    { k: 'name', l: 'Nome', v: H.name },
                    { k: 'tag', l: 'Frase', t: 'area', v: H.tag },
                    { k: 'chips', l: 'Etiquetas (vírgula)', v: H.chips.join(', ') },
                  ],
                  onOk: (v) =>
                    commit((d) => {
                      d.hero.badge = v.badge
                      d.hero.name = v.name
                      d.hero.tag = v.tag
                      d.hero.chips = csv(v.chips)
                      return d
                    }),
                })
              }
            >
              ✎ Editar topo
            </button>
          )}
        </header>

        <div className="stats" id="stats">
          {D.stats.map((s, i) => (
            <div className="stat" key={i}>
              <b>{s.auto ? `${progress}%` : s.v}</b>
              <span>{s.l}</span>
              {edit && (
                <Ctl
                  onUp={() =>
                    commit((d) => {
                      mv(d.stats, i, -1)
                      return d
                    })
                  }
                  onDown={() =>
                    commit((d) => {
                      mv(d.stats, i, 1)
                      return d
                    })
                  }
                  onEdit={() =>
                    openModal({
                      title: 'Editar número',
                      fields: (s.auto ? [] : [{ k: 'v', l: 'Valor', v: s.v }]).concat([
                        { k: 'l', l: 'Descrição', v: s.l },
                      ]),
                      onOk: (v) =>
                        commit((d) => {
                          Object.assign(d.stats[i], v)
                          return d
                        }),
                    })
                  }
                  onDel={() => {
                    if (!confirm('Excluir este item?')) return
                    commit((d) => {
                      d.stats.splice(i, 1)
                      return d
                    })
                  }}
                />
              )}
            </div>
          ))}
          {edit && (
            <button
              type="button"
              className="add"
              onClick={() =>
                openModal({
                  title: 'Novo número',
                  fields: [
                    { k: 'v', l: 'Valor', v: '' },
                    { k: 'l', l: 'Descrição', v: '' },
                  ],
                  onOk: (v) =>
                    commit((d) => {
                      d.stats.push(v)
                      return d
                    }),
                })
              }
            >
              + número
            </button>
          )}
        </div>

        {cardSection('bh')}
        {cardSection('ti')}
        {cardSection('policia')}
        {cardSection('salarios')}

        <div className="quote" id="quote">
          {Q.t}
          <small>{Q.s}</small>
          {edit && (
            <button
              type="button"
              className="add"
              onClick={() =>
                openModal({
                  title: 'Editar frase',
                  fields: [
                    { k: 't', l: 'Frase', t: 'area', v: Q.t },
                    { k: 's', l: 'Legenda', v: Q.s },
                  ],
                  onOk: (v) =>
                    commit((d) => {
                      Object.assign(d.quote, v)
                      return d
                    }),
                })
              }
            >
              ✎ Editar frase
            </button>
          )}
        </div>

        {checkSection('roadmap')}
        {checkSection('taf')}
        {checkSection('checklist')}
      </div>

      <footer>
        <div className="wrap">
          📝 Concursos · 1% todo dia · disciplina &amp; constância
          <br />
          <a href="./Hub.html">← Voltar ao Hub</a>
        </div>
      </footer>

      <div className="tool">
        {edit && (
          <>
            <button type="button" onClick={exportJson}>
              ⬇ Exportar
            </button>
            <button type="button" onClick={() => fileRef.current?.click()}>
              ⬆ Importar
            </button>
            <button type="button" onClick={restore}>
              ↺ Restaurar
            </button>
          </>
        )}
        <button
          type="button"
          className={edit ? 'on' : undefined}
          onClick={() => setEdit((e) => !e)}
          disabled={saving}
        >
          {edit ? '✓ Concluir edição' : '✏️ Editar'}
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".json"
        hidden
        onChange={(e) => {
          importJson(e.target.files?.[0])
          e.target.value = ''
        }}
      />

      {modal && (
        <Modal
          title={modal.title}
          fields={modal.fields}
          onOk={(v) => {
            modal.onOk(v)
            closeModal()
          }}
          onClose={closeModal}
        />
      )}

      <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
    </div>
  )
}
