const TXT = { saving: 'Salvando…', saved: 'Salvo ✓', error: 'Erro ao salvar ✗' }

export default function SaveBadge({ status }) {
  if (status === 'idle') return null
  return (
    <div
      role="status"
      style={{
        position: 'fixed', left: 16, bottom: 16, zIndex: 50, padding: '6px 14px', borderRadius: 99, fontSize: 12,
        fontFamily: 'system-ui, sans-serif', background: status === 'error' ? '#c0392b' : '#1d2631',
        color: '#fff', opacity: status === 'saved' ? 0.7 : 1, pointerEvents: 'none',
      }}
    >
      {TXT[status]}
    </div>
  )
}
