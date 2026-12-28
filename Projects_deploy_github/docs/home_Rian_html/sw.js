const CACHE = 'rian-hub-v1';

// Todos os HTMLs da raiz entram no cache para funcionar offline
const ASSETS = [
  './',
  './Hub.html',
  './Finance.html',
  './Areatiomnitech.html',
  './Concursos.html',
  './Desenvolvimento pessoal.html',
  './Hobbies.html',
  './NewJob.html',
  './Rian.html',
  './Routine_habits.html',
  './School.html',
  './Work.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  // Navegação (abrir HTML): tenta cache primeiro, fallback rede
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match('./Hub.html')))
    );
    return;
  }

  // Outros recursos: cache primeiro, atualiza em background
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetchPromise = fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});