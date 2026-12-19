// JG Concursos - service worker (funciona offline depois da primeira visita)
const V = 'bjv-v243';
const DADOS = 'bjv-dados';   // conteudo-<hash>.bin: o nome muda quando o conteúdo muda, então sobrevive às versões
const BIN = /\/conteudo-[0-9a-f]{8,}\.bin$/, JURIS = /\/juris(-teor)?-[0-9a-f]{8,}\.json$/;
const ESPERA = 4000;           // rede muito lenta (3G ruim): mostra a cópia guardada após 4 s sem resposta
const SHELL = ['./', 'index.html', 'app.html', 'manifest.webmanifest', 'icons/icon-192.png?v=5', 'icons/icon-512.png?v=5', 'icons/maskable-512.png?v=5', 'icons/apple-touch-icon.png?v=5'];

self.addEventListener('install', e => {
  // 'no-cache' revalida no cache HTTP: se o app.html (17 MB) acabou de ser baixado ao abrir a página, volta 304 e não baixa de novo.
  // ('reload' ignorava o cache HTTP e baixava os 17 MB uma segunda vez em toda instalação/atualização)
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'no-cache' }))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== DADOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// grava no cache só quando o arquivo mudou (ETag/Last-Modified). Antes, a cada abertura do app o app.html (17 MB)
// e o leis.json (5 MB) eram regravados inteiros no Cache Storage, mesmo vindo 304 do servidor.
const marca = r => r && (r.headers.get('etag') || r.headers.get('last-modified'));
function guarda(e, c, req, r) {
  const u = new URL(req.url);
  if (u.origin === location.origin) u.search = '';   // uma cópia por arquivo (app.html?x=1 não duplica os 17 MB)
  const p = c.match(u.href).then(v => {
    if (v && marca(r) && marca(v) === marca(r)) { if (r.body) r.body.cancel().catch(() => {}); return null; }
    return c.put(u.href, r);
  }).catch(() => null);
  try { e.waitUntil(p); } catch (_) {}
  return p;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mesmaOrigem = url.origin === location.origin;
  const fonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (mesmaOrigem && /venda\.html$/.test(url.pathname)) return;   // página de venda: sempre direto da rede
  if (mesmaOrigem && JURIS.test(url.pathname)) return;   // jurisprudência: baixada 1 vez e guardada no IndexedDB pelo app
  if (!mesmaOrigem && !fonte) return;            // leis.json do GitHub etc. vão direto à rede
  if (mesmaOrigem && BIN.test(url.pathname)) {
    e.respondWith(caches.open(DADOS).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r && r.ok) e.waitUntil(c.put(req, r.clone()).then(() => c.keys()).then(ks => Promise.all(ks.filter(k => k.url !== req.url).map(k => c.delete(k)))));
      return r;
    }));
    return;
  }
  if (mesmaOrigem && (req.mode === 'navigate' || /(app|index)\.html$/.test(url.pathname))) {
    // páginas do app: rede primeiro (304 barato se nada mudou); sem rede, usa a cópia guardada
    e.respondWith(
      caches.open(V).then(async c => {
        try {
          const r = await fetch(req, { cache: 'no-cache' });
          if (r && r.ok) guarda(e, c, req, r.clone());
          return r;
        } catch (_) {
          const hit = await c.match(req, { ignoreSearch: true });
          return hit || c.match(url.pathname.endsWith('app.html') ? 'app.html' : 'index.html');
        }
      })
    );
    return;
  }
  e.respondWith(
    caches.open(V).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      // revalida em segundo plano (304 barato se nada mudou)
      const net = fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) guarda(e, c, req, r.clone()); return r; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      const r = await net;
      return r || (req.mode === 'navigate' ? c.match(url.pathname.endsWith('app.html') ? 'app.html' : 'index.html') : Response.error());
    })
  );
});
