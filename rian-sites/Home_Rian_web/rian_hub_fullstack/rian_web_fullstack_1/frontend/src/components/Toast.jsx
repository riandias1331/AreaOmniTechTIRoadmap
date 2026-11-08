import { useEffect } from 'react';
import styles from './Toast.module.css';

export default function Toast({ message, error, onClose }) {
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(onClose, 2200);
    return () => clearTimeout(id);
  }, [message, onClose]);

  if (!message) return null;
  return (
    <div className={`${styles.toast} ${error ? styles.error : ''}`}>
      {message}
    </div>
  );
}