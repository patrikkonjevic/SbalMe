const CACHE_NAME = 'sbalme-v6';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // Volání na Supabase API neposílat do cache (řeší localStorage v aplikaci)
  if (req.url.includes('supabase.co')) return;

  // Stale-while-revalidate: appka se otevře hned z cache a nová verze
  // se stáhne na pozadí (projeví se při dalším otevření).
  e.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
      const network = fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            cache.put(req, res.clone());
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        e.waitUntil(network);
        return cached;
      }
      const res = await network;
      return res || (await cache.match('./index.html')) || Response.error();
    })
  );
});
