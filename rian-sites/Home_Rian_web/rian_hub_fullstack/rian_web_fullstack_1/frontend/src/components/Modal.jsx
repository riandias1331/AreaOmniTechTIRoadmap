import { useEffect, useState } from 'react';
import styles from './Modal.module.css';

export default function Modal({ open, title, fields, initial, onConfirm, onCancel }) {
  const [values, setValues] = useState({});

  useEffect(() => {
    if (open) setValues(initial || {});
  }, [open, initial]);

  if (!open) return null;

  const set = (key, v) => setValues((s) => ({ ...s, [key]: v }));

  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className={styles.box}>
        <h3>{title}</h3>
        <div className={styles.fields}>
          {fields.map((f) => (
            <label key={f.key} className={styles.field}>
              <span>{f.label}</span>
              {f.type === 'checkbox' ? (
                <input
                  type="checkbox"
                  checked={!!values[f.key]}
                  onChange={(e) => set(f.key, e.target.checked)}
                />
              ) : (
                <input
                  type={f.type || 'text'}
                  step={f.type === 'number' ? '0.01' : undefined}
                  value={values[f.key] ?? ''}
                  onChange={(e) =>
                    set(f.key, f.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)
                  }
                />
              )}
            </label>
          ))}
        </div>
        <div className={styles.actions}>
          <button className={styles.btn} onClick={onCancel}>Cancelar</button>
          <button className={`${styles.btn} ${styles.primary}`} onClick={() => onConfirm(values)}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}