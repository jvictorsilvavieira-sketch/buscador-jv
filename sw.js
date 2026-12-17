// JG Concursos - service worker v235 (atualização robusta + offline após 1ª visita)
// Correção do cliente preso em build antigo: o SW novo assume na hora
// (skipWaiting + clients.claim), apaga caches de shell antigos e nunca
// serve app/index/versao.json de cache velho quando há rede.
const V = 'bjv-v237';
const BUILD = 237;
const SHELL = ['./', 'index.html', 'app.html', 'manifest.webmanifest', 'jg-v237.css?v=237', 'jg-v237.js?v=237', 'icons/icon-192.png?v=5', 'icons/icon-512.png?v=5'];

self.addEventListener('install', e => {
  // allSettled: um arquivo falhando não pode travar a atualização inteira.
  e.waitUntil(
    caches.open(V)
      .then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      // Só caches de shell nossos (bjv-*); dados do aluno vivem em
      // localStorage/IndexedDB e nunca são tocados aqui.
      .then(ks => Promise.all(ks.filter(k => k.startsWith('bjv-') && k !== V).map(k => caches.delete(k))))
      .catch(() => {})
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => cs.forEach(c => { try { c.postMessage({ type: 'jv-sw', build: BUILD }); } catch (_) {} }))
      .catch(() => {})
  );
});

// A página pode pedir para o SW novo assumir imediatamente.
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'jv-skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mesmaOrigem = url.origin === location.origin;
  const fonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (mesmaOrigem && /venda\.html$/.test(url.pathname)) return; // venda: sempre rede
  if (!mesmaOrigem && !fonte) return; // Supabase/leis.json externo: rede direta

  // versao.json: NUNCA de cache (é o termômetro de atualização da página).
  if (mesmaOrigem && /versao\.json$/.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // app/index (navegação): rede primeiro, sem cache HTTP no caminho
  // (GitHub Pages manda max-age=600; no-store fura isso). Offline: shell.
  if (mesmaOrigem && (req.mode === 'navigate' || /(app|index)\.html$/.test(url.pathname))) {
    e.respondWith(
      (async () => {
        const c = await caches.open(V);
        try {
          const r = await fetch(req, { cache: 'no-store' });
          if (r && r.ok) c.put(req, r.clone());
          return r;
        } catch (_) {
          const hit = await c.match(req, { ignoreSearch: true });
          return hit || c.match(url.pathname.endsWith('app.html') ? 'app.html' : 'index.html');
        }
      })()
    );
    return;
  }

  // Demais assets da origem/fontes: cache primeiro + revalida em 2º plano.
  e.respondWith(
    (async () => {
      const c = await caches.open(V);
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req, { cache: 'no-cache' })
        .then(r => { if (r && r.ok) c.put(req, r.clone()); return r; })
        .catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      const r = await net;
      return r || Response.error();
    })()
  );
});
