import styles from './Table.module.css';

export default function Table({ columns, data, onEdit, onDelete, emptyMsg }) {
  if (!data.length) {
    return <p className={styles.empty}>{emptyMsg || 'Nenhum registro.'}</p>;
  }
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((c) => <th key={c.key}>{c.label}</th>)}
            <th style={{ width: 80 }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((c) => (
                <td key={c.key}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
              <td className={styles.actions}>
                {onEdit && (
                  <button className={styles.icon} onClick={() => onEdit(row)} title="Editar">✎</button>
                )}
                {onDelete && (
                  <button className={`${styles.icon} ${styles.danger}`} onClick={() => onDelete(row)} title="Excluir">🗑</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}