
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../lib/storage';
import { nextId } from '../lib/format';
import { FINANCAS_DEFAULTS } from '../lib/defaults/financas';

const KEY = 'financas';

const clone = (o) => JSON.parse(JSON.stringify(o));

export function useFinancas() {
  const [state, setState] = useState(() => {
    const saved = storage.load(KEY);
    return saved ? { ...clone(FINANCAS_DEFAULTS), ...saved } : clone(FINANCAS_DEFAULTS);
  });

  // Persiste qualquer mudança
  useEffect(() => {
    storage.save(KEY, state);
  }, [state]);

  const setSalario = useCallback((v) => {
    setState((s) => ({ ...s, salario: Number(v) || 0 }));
  }, []);

  const reset = useCallback(() => {
    storage.clear(KEY);
    setState(clone(FINANCAS_DEFAULTS));
  }, []);

  // CRUD genérico por coleção
  const addItem = useCallback((coll, item) => {
    setState((s) => {
      const arr = s[coll];
      return { ...s, [coll]: [...arr, { ...item, id: nextId(arr) }] };
    });
  }, []);

  const updateItem = useCallback((coll, id, patch) => {
    setState((s) => ({
      ...s,
      [coll]: s[coll].map((i) => (i.id === id ? { ...i, ...patch } : i)),
    }));
  }, []);

  const removeItem = useCallback((coll, id) => {
    setState((s) => ({ ...s, [coll]: s[coll].filter((i) => i.id !== id) }));
  }, []);

  return { state, setSalario, reset, addItem, updateItem, removeItem };
}