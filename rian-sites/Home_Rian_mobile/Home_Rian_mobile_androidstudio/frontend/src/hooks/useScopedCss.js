import { useLayoutEffect } from 'react'

/** Injeta o CSS da página enquanto ela está montada (cada página tem seu próprio tema). */
export default function useScopedCss(css) {
  useLayoutEffect(() => {
    const el = document.createElement('style')
    el.textContent = css
    document.head.appendChild(el)
    return () => el.remove()
  }, [css])
}
