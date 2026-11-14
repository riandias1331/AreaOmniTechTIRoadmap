import { useEffect, useRef } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Routine from './pages/Routine.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Finance from './pages/Finance.jsx'
import { exitApp, hideSplash, onBackButton } from './native.js'

/** Integra com o app nativo (Capacitor): botão voltar + splash. No navegador não faz nada. */
function NativeShell() {
  const nav = useNavigate()
  const { pathname } = useLocation()
  const path = useRef(pathname)
  path.current = pathname

  useEffect(() => {
    hideSplash()
    let off = () => {}
    let alive = true
    onBackButton(() => (path.current === '/' ? exitApp() : nav('/', { replace: true }))).then((fn) => {
      if (alive) off = fn; else fn()
    })
    return () => { alive = false; off() }
  }, [nav])
  return null
}

// HashRouter: funciona em hospedagem estática, no Electron (file://) e dentro do app Capacitor
export default function App() {
  return (
    <HashRouter>
      <NativeShell />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rotina/:tab?" element={<Routine />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/financas" element={<Finance />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
