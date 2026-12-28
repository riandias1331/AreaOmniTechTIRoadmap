import { useEffect } from 'react'
import { setBars } from '../native.js'

/** Título + favicon (emoji) + cor da barra de status, por página. */
export default function usePageMeta(title, emoji, barColor = '#0b0d10') {
  useEffect(() => {
    const link = document.querySelector('link[rel=icon]')
    const old = { title: document.title, href: link?.getAttribute('href') }
    document.title = title
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="26" fill="#12171d"/><text x="50" y="78" font-size="80" text-anchor="middle">${emoji}</text></svg>`
    link?.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg))
    setBars(barColor)
    return () => {
      document.title = old.title
      if (old.href) link?.setAttribute('href', old.href)
    }
  }, [title, emoji, barColor])
}
