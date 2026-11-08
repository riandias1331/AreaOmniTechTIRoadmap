import Card from '../components/Card';
import styles from './Roadmap.module.css';

export default function Roadmap() {
  return (
    <div className={styles.page}>
      <Card title="💻 AreaTIOmnitech — Roadmap">
        <p className={styles.msg}>
          Esta página ainda não foi portada. O hook <code>useRoadmap</code> e o arquivo
          <code>defaults/roadmap.js</code> já existem em <code>src/hooks</code> e <code>src/lib/defaults</code>.
          Cole o array <code>P</code> do <code>Areatiomnitech.html</code> em <code>defaults/roadmap.js</code>
          e replique o padrão de <code>Financas.jsx</code> para o <code>Roadmap.jsx</code>.
        </p>
      </Card>
    </div>
  );
}