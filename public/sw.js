// SrmaLingua – service worker (instalace na plochu + rychlejší načítání)
// Stránka: vždy nejdřív ze sítě (ať se aktualizace projeví hned), bez sítě z mezipaměti.
// Obrázky, písma a styly: z mezipaměti, na pozadí se obnoví.
// API, e-maily a vše, co není GET ze stejné domény, jde vždy jen přes síť.
const CACHE = 'srma-v3';
const CORE = ['/', '/tailwind.css', '/nunito.css', '/favicon.svg', '/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.endsWith('.php')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('/', copy));
          }
          return res;
        })
        .catch(() => caches.match('/').then((r) => r || Response.error()))
    );
    return;
  }

  if (/\.(css|js|woff2|webp|png|jpg|svg)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((cached) => {
        const fresh = fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => {
                // Soubory s verzí (app.js?v=…, kurzy/de.js?v=…): starší verze se smažou, ať mezipaměť neroste
                if (url.search) {
                  c.keys().then((keys) =>
                    keys.forEach((k) => {
                      const ku = new URL(k.url);
                      if (ku.pathname === url.pathname && ku.search !== url.search) c.delete(k);
                    })
                  );
                }
                return c.put(req, copy);
              });
            }
            return res;
          })
          .catch(() => cached);
        return cached || fresh;
      })
    );
  }
});

// Upozornění v mobilu (api/push.php): server pošle jen prázdné „probuzení“, text je tady
self.addEventListener('push', (e) => {
  e.waitUntil(
    self.registration.showNotification('SrmaLingua', {
      body: '🔥 Nezapomeň na sérii! Dnešní lekce ještě čeká – stačí pár minut.',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: 'srma-streak'
    })
  );
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const open = list.find((c) => new URL(c.url).origin === self.location.origin);
      return open ? open.focus() : self.clients.openWindow('/');
    })
  );
});
