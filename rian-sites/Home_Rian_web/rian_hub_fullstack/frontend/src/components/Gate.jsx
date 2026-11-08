import { useEffect, useState } from 'react'

const box = { minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24, color: 'inherit' }

/** Carrega dados da API antes de renderizar a página; mostra loading/erro com "tentar de novo". */
export default function Gate({ load, children }) {
  const [st, setSt] = useState({ s: 'loading' })
  const [n, setN] = useState(0)

  useEffect(() => {
    let alive = true
    setSt({ s: 'loading' })
    load()
      .then((d) => alive && setSt({ s: 'ready', d }))
      .catch((e) => alive && setSt({ s: 'error', e }))
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n])

  if (st.s === 'ready') return children(st.d)
  if (st.s === 'loading') return <div style={box}>Carregando…</div>
  return (
    <div style={box}>
      <div>
        <p style={{ marginBottom: 8, fontWeight: 600 }}>Não foi possível falar com a API.</p>
        <p style={{ opacity: 0.7, marginBottom: 16, fontSize: 14 }}>
          {st.e.message} — o backend está rodando? (<code>npm run dev</code> na pasta backend)
        </p>
        <button onClick={() => setN((x) => x + 1)} style={{ padding: '8px 18px', borderRadius: 99, cursor: 'pointer' }}>
          Tentar de novo
        </button>
      </div>
    </div>
  )
}
