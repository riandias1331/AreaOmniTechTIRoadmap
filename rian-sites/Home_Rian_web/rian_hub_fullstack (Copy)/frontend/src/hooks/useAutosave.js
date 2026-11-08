import { useEffect, useRef, useState } from 'react'

/**
 * Salva `value` no servidor (debounce) sempre que ele mudar.
 * - ignora o valor inicial (já veio do servidor)
 * - ao sair da página, grava o que estiver pendente
 */
export default function useAutosave(value, save, delay = 700) {
  const [status, setStatus] = useState('idle') // idle | saving | saved | error
  const last = useRef(value)
  const pending = useRef(null)
  const saveRef = useRef(save)
  saveRef.current = save

  useEffect(() => {
    if (value === last.current) return
    pending.current = value
    setStatus('saving')
    const t = setTimeout(async () => {
      try {
        await saveRef.current(value)
        last.current = value
        pending.current = null
        setStatus('saved')
      } catch {
        setStatus('error')
      }
    }, delay)
    return () => clearTimeout(t)
  }, [value, delay])

  useEffect(
    () => () => {
      if (pending.current !== null && pending.current !== last.current) saveRef.current(pending.current).catch(() => {})
    },
    []
  )

  return status
}
