
// src/hooks/useRotina.js
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../lib/storage';
import { ROTINA_DEFAULTS } from '../lib/defaults/rotina';

const KEY = 'rotina';

export function useRotina() {
  const [state, setState] = useState(
    () => storage.load(KEY) || JSON.parse(JSON.stringify(ROTINA_DEFAULTS))
  );
  useEffect(() => { storage.save(KEY, state); }, [state]);
  const reset = useCallback(() => {
    storage.clear(KEY);
    setState(JSON.parse(JSON.stringify(ROTINA_DEFAULTS)));
  }, []);
  return { state, setState, reset };
}