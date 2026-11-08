import Card from '../components/Card.jsx'
import { pages } from '../data/pages.js'
import css from '../styles/home.css?inline'
import useScopedCss from '../hooks/useScopedCss.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Home() {
  useScopedCss(css)
  usePageMeta('🏠 Rian · Hub', '🏠')
  return (
    <div className="wrap">
      <header className="hero">
        <div className="hero-badge"><i className="fas fa-bolt" /> Rian · Personal Hub</div>
        <h1><i className="fas fa-house" />Bem-vindo ao seu Hub</h1>
        <p>Escolha onde quer entrar. Cada página é um sistema separado, mas todos moram aqui.</p>
      </header>
      <main className="cards">
        {pages.map((p) => <Card key={p.id} {...p} />)}
      </main>
      <footer className="foot">
        <i className="fas fa-shield-alt" />
        <span>1% todo dia · disciplina &amp; constância</span>
        <i className="fas fa-shield-alt" />
      </footer>
    </div>
  )
}
