import styles from './Card.module.css';

export default function Card({ title, actions, children, footer }) {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h2>{title}</h2>
        <div className={styles.actions}>{actions}</div>
      </header>
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}