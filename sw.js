// JG Concursos - service worker (funciona offline depois da primeira visita)
// v245: ícone com erro não trava a atualização; não apaga caches de outros; o .bin anterior só sai depois que o app confirma que abriu
// o novo (guarda os 2 últimos); rede lenta na abertura mostra a cópia guardada após 4 s; versao.json nunca sai do cache.
const V = 'bjv-v264';
const DADOS = 'bjv-dados';   // conteudo-<hash>.bin: o nome muda quando o conteúdo muda, então sobrevive às versões
// r4 · conteudo-<hash>.bin (pacote único, modo antigo) ou conteudo-a-<hash>.bin / conteudo-b-<hash>.bin (semana 1 / completo)
const BIN = /\/conteudo-(?:([ab])-)?[0-9a-f]{8,}\.bin$/, JURIS = /\/juris(-teor)?-[0-9a-f]{8,}\.json$/;
const ESPERA = 4000;           // rede muito lenta (3G ruim): mostra a cópia guardada após 4 s sem resposta
const ESSENCIAIS = ['./', 'index.html', 'app.html', 'manifest.webmanifest'];
const ICONES = ['icons/icon-192.png?v=5', 'icons/icon-512.png?v=5', 'icons/maskable-512.png?v=5', 'icons/apple-touch-icon.png?v=5'];
const NOSSO = /^bjv-v\d+$/;    // só apaga caches de versão deste app (nunca bjv-dados, nem caches de outra instalação ou de outro app)

self.addEventListener('install', e => {
  // 'no-cache' revalida no cache HTTP: se o app.html acabou de ser baixado ao abrir a página, volta 304 e não baixa de novo.
  // Essenciais com Promise.all (se faltar, a instalação falha e o SW antigo continua); ícones com allSettled (1 ícone 404 não trava).
  e.waitUntil(caches.open(V).then(c => Promise.all(ESSENCIAIS.map(u => c.add(new Request(u, { cache: 'no-cache' }))))
    .then(() => Promise.allSettled(ICONES.map(u => c.add(new Request(u, { cache: 'no-cache' })))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && NOSSO.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// o app avisa quando abriu um .bin: fica esse e o anterior (app.html velho, sem internet, ainda abre); o resto sai
const tipoDe = u => { try { return (new URL(u).pathname.match(BIN) || [])[1] || ''; } catch (_) { return ''; } };
function arrumaBins(nome) {
  return caches.open(DADOS).then(c => c.keys().then(ks => {
    const bins = ks.filter(k => { try { return BIN.test(new URL(k.url).pathname); } catch (_) { return false; } });
    const atual = bins.find(k => new URL(k.url).pathname === nome);
    if (!atual) return;
    const outros = bins.filter(k => k !== atual), fica = new Set([atual.url]);
    if (outros.length) fica.add(outros[outros.length - 1].url);                 // o anterior (o mais recente dos outros)
    if (tipoDe(atual.url) === 'a') { const b = outros.filter(k => tipoDe(k.url) === 'b').pop(); if (b) fica.add(b.url); } // semana 1 não apaga o completo
    return Promise.all(bins.filter(k => !fica.has(k.url)).map(k => c.delete(k)));
  })).catch(() => null);
}
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d && d.tipo === 'bin-ok' && typeof d.nome === 'string' && BIN.test(d.nome)) { const p = arrumaBins(d.nome); try { e.waitUntil(p); } catch (_) {} }
});
// v253 (inov2) · tocar num aviso (mostrado pelo service worker no celular) traz o app para a frente, ou abre se estava fechado
self.addEventListener('notificationclick', e => {
  try { e.notification.close(); } catch (_) {}
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const nosso = cs.find(c => { try { return new URL(c.url).origin === location.origin; } catch (_) { return false; } });
    if (nosso && nosso.focus) return nosso.focus();
    if (self.clients.openWindow) return self.clients.openWindow('app.html');
  }).catch(() => null));
});
// grava no cache só quando o arquivo mudou (ETag/Last-Modified)
const marca = r => r && (r.headers.get('etag') || r.headers.get('last-modified'));
function guarda(e, c, req, r) {
  const u = new URL(req.url);
  if (u.origin === location.origin) u.search = '';   // uma cópia por arquivo (app.html?x=1 não duplica)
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
  if (mesmaOrigem && /versao\.json$/.test(url.pathname)) return;   // versão mínima / desligamento de emergência: sempre da rede
  if (mesmaOrigem && JURIS.test(url.pathname)) return;   // jurisprudência: baixada 1 vez e guardada no IndexedDB pelo app
  if (!mesmaOrigem && !fonte) return;            // Supabase, leis.json do GitHub etc. vão direto à rede
  if (mesmaOrigem && BIN.test(url.pathname)) {
    e.respondWith(caches.open(DADOS).then(async c => {
      const hit = req.cache === 'reload' ? null : await c.match(req);   // 'reload' = o app achou a cópia estragada e pediu de novo
      if (hit) return hit;
      const r = await fetch(req);
      // não apaga nada aqui: o .bin anterior só sai quando o app confirma que abriu o novo (mensagem bin-ok).
      // Rede de segurança: se acumular mais de 3 .bin, sai o mais antigo.
      if (r && r.ok) e.waitUntil(c.put(req, r.clone()).then(() => c.keys()).then(ks => {
        const bins = ks.filter(k => { try { return BIN.test(new URL(k.url).pathname) && k.url !== req.url; } catch (_) { return false; } });
        return bins.length > 2 ? Promise.all(bins.slice(0, bins.length - 2).map(k => c.delete(k))) : null;
      }).catch(() => null));
      return r;
    }));
    return;
  }
  if (mesmaOrigem && (req.mode === 'navigate' || /(app|index)\.html$/.test(url.pathname))) {
    // páginas do app: rede primeiro (304 barato se nada mudou); sem rede, ou rede parada por mais de 4 s, usa a cópia guardada
    e.respondWith(caches.open(V).then(c => new Promise(resolve => {
      let feito = false;
      const copia = () => c.match(req, { ignoreSearch: true }).then(h => h || c.match(url.pathname.endsWith('app.html') ? 'app.html' : 'index.html'));
      const fim = r => { if (!feito && r) { feito = true; resolve(r); } };
      setTimeout(() => { if (!feito) copia().then(fim).catch(() => {}); }, ESPERA);
      fetch(req, { cache: 'no-cache' }).then(r => {
        if (r && r.ok) guarda(e, c, req, r.clone());
        fim(r);
      }, () => {
        copia().then(h => { if (!feito) { feito = true; resolve(h || Response.error()); } }).catch(() => { if (!feito) { feito = true; resolve(Response.error()); } });
      });
    })));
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
