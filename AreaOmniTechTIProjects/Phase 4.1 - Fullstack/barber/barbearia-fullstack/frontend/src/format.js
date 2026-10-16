export const moeda = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** "10:00:00" -> "10:00" */
export const hora = (texto) => texto.slice(0, 5)

/** LocalDateTime sem fuso ("2027-01-04T10:00:00") é interpretado como horário local, que é o desejado. */
export const dataHora = (iso) =>
  new Date(iso).toLocaleString('pt-BR', {
    weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
  })

/** Data local no formato YYYY-MM-DD, somando `dias` a partir de hoje. */
export function dataISO(dias = 0) {
  const d = new Date()
  d.setDate(d.getDate() + dias)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export const rotuloStatus = {
  AGENDADO: 'Agendado',
  CONFIRMADO: 'Confirmado',
  CONCLUIDO: 'Concluído',
  CANCELADO: 'Cancelado',
}
