const KEY = 'rian-api-url'
const DEFAULT_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333/api'

/** "192.168.0.10:3333" -> "http://192.168.0.10:3333/api" */
export function normalizeApiUrl(input) {
  let s = (input || '').trim()
  if (!s) return ''
  if (!/^https?:\/\//i.test(s)) s = 'http://' + s
  try {
    const u = new URL(s)
    if (u.pathname === '/' || u.pathname === '') u.pathname = '/api'
    return u.toString().replace(/\/+$/, '')
  } catch {
    return ''
  }
}

export const getApiUrl = () => localStorage.getItem(KEY) || DEFAULT_URL

/** Salva a URL da API (vazio = volta ao padrão). Devolve a URL efetiva. */
export function setApiUrl(input) {
  const v = normalizeApiUrl(input)
  if (v) localStorage.setItem(KEY, v)
  else localStorage.removeItem(KEY)
  return getApiUrl()
}

async function req(method, path, body) {
  const res = await fetch(getApiUrl() + path, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    let msg = res.statusText
    try { msg = (await res.json()).error || msg } catch { /* sem corpo */ }
    throw new Error(msg)
  }
  return res.status === 204 ? null : res.json()
}

export const api = {
  get: (p) => req('GET', p),
  post: (p, b) => req('POST', p, b),
  put: (p, b) => req('PUT', p, b),
  del: (p) => req('DELETE', p),
}
