// Create a multi-page SPA with React Router DOM
// React Router é o padrão pra criar navegação em Single Page Applications (SPA).
// Instalação
// Bashnpm install react-router-dom
// Estrutura básica (src/main.jsx ou App.jsx)
// jsx// src/main.jsx (se usar Vite)
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
jsx// src/App.jsx
import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1>Página Home</h1>
}

function Sobre() {
  return <h1>Sobre Mim</h1>
}

function Projetos() {
  return <h1>Meus Projetos</h1>
}

function NotFound() {
  return <h1>404 - Página não encontrada</h1>
}

export default function App() {
  return (
    <>
      <nav style={{ padding: '20px', background: '#333', color: 'white' }}>
        <Link to="/" style={{ margin: '0 15px', color: 'white' }}>Home</Link>
        <Link to="/sobre" style={{ margin: '0 15px', color: 'white' }}>Sobre</Link>
        <Link to="/projetos" style={{ margin: '0 15px', color: 'white' }}>Projetos</Link>
      </nav>

      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}