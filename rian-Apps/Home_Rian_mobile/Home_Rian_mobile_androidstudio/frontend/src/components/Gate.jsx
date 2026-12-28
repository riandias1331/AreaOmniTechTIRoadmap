import { useEffect, useState } from 'react'
import { getApiUrl, setApiUrl } from '../api/client.js'

const box = { minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24, color: 'inherit' }
const field = { width: '100%', maxWidth: 360, padding: '10px 12px', borderRadius: 10, border: '1px solid #8886', background: 'transparent', color: 'inherit', font: 'inherit' }
const btn = { padding: '10px 18px', borderRadius: 99, cursor: 'pointer', font: 'inherit' }

/** Carrega dados da API antes de renderizar a página; no erro, deixa trocar a URL do servidor. */
export default function Gate({ load, children }) {
  const [st, setSt] = useState({ s: 'loading' })
  const [n, setN] = useState(0)
  const [url, setUrl] = useState(getApiUrl())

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

  const retry = () => { setUrl(setApiUrl(url)); setN((x) => x + 1) }
  return (
    <div style={box}>
      <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%' }}>
        <p style={{ fontWeight: 600 }}>Não foi possível falar com a API.</p>
        <p style={{ opacity: 0.7, fontSize: 14 }}>{st.e.message}</p>
        <label style={{ fontSize: 13, opacity: 0.8 }}>Endereço do servidor</label>
        <input style={field} value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url"
          autoCapitalize="none" autoCorrect="off" placeholder="http://192.168.0.10:3333/api" />
        <p style={{ opacity: 0.6, fontSize: 12, maxWidth: 360 }}>
          No celular, "localhost" é o próprio aparelho: use o IP do computador na mesma rede Wi-Fi (ou o endereço do servidor publicado).
        </p>
        <button style={btn} onClick={retry}>Salvar e tentar de novo</button>
      </div>
    </div>
  )
}
