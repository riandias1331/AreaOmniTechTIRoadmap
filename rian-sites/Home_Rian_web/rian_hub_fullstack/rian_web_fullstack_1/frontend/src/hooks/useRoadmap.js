
// src/hooks/useRoadmap.js
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../lib/storage';
import { ROADMAP_DEFAULTS } from '../lib/defaults/roadmap';

const KEY = 'roadmap';

export function useRoadmap() {
  const [state, setState] = useState(
    () => storage.load(KEY) || JSON.parse(JSON.stringify(ROADMAP_DEFAULTS))
  );
  useEffect(() => { storage.save(KEY, state); }, [state]);
  const reset = useCallback(() => {
    storage.clear(KEY);
    setState(JSON.parse(JSON.stringify(ROADMAP_DEFAULTS)));
  }, []);
  return { state, setState, reset };
}