import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/financas', label: 'Finanças' },
  { to: '/roadmap', label: 'Roadmap TI' },
  { to: '/rotina', label: 'Rotina' },
];

export default function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>Rian · Hub</NavLink>
        <nav className={styles.nav}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}