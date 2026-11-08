import Card from '../components/Card';
import styles from './Rotina.module.css';

export default function Rotina() {
  return (
    <div className={styles.page}>
      <Card title="🛡️ Rotina & Hábitos">
        <p className={styles.msg}>
          Página pendente. O hook <code>useRotina</code> e <code>defaults/rotina.js</code> já estão prontos.
          Cole o objeto <code>DEF</code> do <code>Routine_habits.html</code> em <code>defaults/rotina.js</code>
          e siga o padrão de <code>Financas.jsx</code>.
        </p>
      </Card>
    </div>
  );
}