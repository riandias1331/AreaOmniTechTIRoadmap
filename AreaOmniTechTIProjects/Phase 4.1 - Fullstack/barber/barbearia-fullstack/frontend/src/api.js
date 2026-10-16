// Camada de acesso à API: um único lugar cuida de token, JSON e erros.

const TOKEN_KEY = 'barbearia.token'

// sessionStorage: o token some ao fechar a aba (trade-off consciente: menos conveniente,
// porém reduz a janela de exposição em comparação ao localStorage).
export const tokenStore = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
}

let aoExpirarSessao = () => {}
export const definirAoExpirarSessao = (fn) => {
  aoExpirarSessao = fn
}

export class ApiError extends Error {
  constructor(status, mensagem, campos) {
    super(mensagem)
    this.status = status
    this.campos = campos // erros por campo, quando a validação falha (400)
  }
}

/** Texto amigável para exibir ao usuário. */
export function mensagemDeErro(e) {
  if (e instanceof ApiError && e.campos) return Object.values(e.campos).join(' · ')
  return e?.message || 'Erro inesperado'
}

async function request(caminho, { method = 'GET', body, params } = {}) {
  const url = new URL(caminho, window.location.origin)
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
    })
  }
  const headers = {}
  const token = tokenStore.get()
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let res
  try {
    res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined })
  } catch {
    throw new ApiError(0, 'Não foi possível conectar ao servidor. Tente novamente.')
  }

  if (res.status === 204) return null
  const dados = await res.json().catch(() => null)

  if (!res.ok) {
    if (res.status === 401 && token) aoExpirarSessao() // token expirado ou inválido
    throw new ApiError(res.status, dados?.detail ?? 'Erro inesperado', dados?.erros)
  }
  return dados
}

export const api = {
  login: (email, senha) => request('/api/auth/login', { method: 'POST', body: { email, senha } }),
  registro: (dados) => request('/api/auth/registro', { method: 'POST', body: dados }),
  me: () => request('/api/usuarios/me'),

  barbeiros: () => request('/api/barbeiros'),
  criarBarbeiro: (dados) => request('/api/barbeiros', { method: 'POST', body: dados }),
  desativarBarbeiro: (id) => request(`/api/barbeiros/${id}`, { method: 'DELETE' }),

  servicos: () => request('/api/servicos'),
  criarServico: (dados) => request('/api/servicos', { method: 'POST', body: dados }),
  atualizarServico: (id, dados) => request(`/api/servicos/${id}`, { method: 'PUT', body: dados }),
  desativarServico: (id) => request(`/api/servicos/${id}`, { method: 'DELETE' }),

  disponibilidade: (params) => request('/api/agendamentos/disponibilidade', { params }),
  criarAgendamento: (dados) => request('/api/agendamentos', { method: 'POST', body: dados }),
  listarAgendamentos: (params) => request('/api/agendamentos', { params }),
  cancelarAgendamento: (id) => request(`/api/agendamentos/${id}/cancelar`, { method: 'PATCH' }),
  atualizarStatus: (id, status) => request(`/api/agendamentos/${id}/status`, { method: 'PATCH', body: { status } }),
}
