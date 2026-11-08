import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const cards = [
  { to: '/rotina', icon: '🛡️', title: 'Rotina', desc: 'Hábitos, tarefas, treinos, estudos e revisões.', accent: 'var(--green)' },
  { to: '/roadmap', icon: '💻', title: 'Roadmap TI', desc: 'AreaTIOmnitech — fases, domínios e progresso.', accent: 'var(--accent)' },
  { to: '/financas', icon: '💰', title: 'Finanças', desc: 'Controle de gastos, orçamento e patrimônio.', accent: 'var(--accent-2)' },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.badge}>⚡ Rian · Personal Hub</span>
        <h1>Bem-vindo ao seu Hub</h1>
        <p>Escolha onde quer entrar. Cada página é um sistema separado, mas todos moram aqui.</p>
      </header>
      <div className={styles.grid}>
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className={styles.card} style={{ '--accent-local': c.accent }}>
            <div className={styles.icon}>{c.icon}</div>
            <h2>{c.title}</h2>
            <p>{c.desc}</p>
            <span className={styles.arrow}>Entrar →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}