// Única camada que fala com "o mundo exterior".
// Hoje: localStorage. Amanhã: fetch('/api/...'). Ninguém mais precisa saber.

const PREFIX = 'rian-hub:';

export const storage = {
  load(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  save(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  clear(key) {
    localStorage.removeItem(PREFIX + key);
  },
};

// // Amanhã — backend ligado
// const API = import.meta.env.VITE_API_URL || '/api';

// export const storage = {
//   async load(key) {
//     const r = await fetch(`${API}/${key}`);
//     return r.ok ? r.json() : null;
//   },
//   async save(key, value) {
//     await fetch(`${API}/${key}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(value),
//     });
//   },
//   async clear(key) {
//     await fetch(`${API}/${key}`, { method: 'DELETE' });
//   },
// };