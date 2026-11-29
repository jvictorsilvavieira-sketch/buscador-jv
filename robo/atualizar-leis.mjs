// Robô das leis: baixa as leis do Planalto e grava tudo em leis.json (na raiz do repositório).
// Roda sozinho no GitHub Actions (veja .github/workflows/leis.yml). Uso manual: node robo/atualizar-leis.mjs
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { lzTxt, lzParse, lzHash, lzMapa } from './parse.mjs';

globalThis.DOMParser = new JSDOM('').window.DOMParser;

// lista de leis = a mesma que está no index.html (LEIS_PADRAO)
const idx = fs.readFileSync('index.html', 'utf8');
const ini = idx.indexOf('var LEIS_PADRAO=[');
const fim = idx.indexOf('}];', ini) + 2;
const padrao = new Function('return ' + idx.slice(idx.indexOf('[', ini), fim))();

let anterior = { leis: [] };
try { anterior = JSON.parse(fs.readFileSync('leis.json', 'utf8')); } catch {}
const antes = Object.fromEntries((anterior.leis || []).map(l => [l.id, l]));
const DIA = 864e5;

async function baixar(url) {
  for (let t = 1; t <= 3; t++) {
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BuscadorJV-robo)', 'Accept': 'text/html' },
        signal: AbortSignal.timeout(60000),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const h = lzTxt(await r.arrayBuffer());
      if (h.length < 3000 || !/Art\.?\s*1/.test(h)) throw new Error('página sem texto de lei');
      return h;
    } catch (e) {
      if (t === 3) throw e;
      await new Promise(ok => setTimeout(ok, 4000 * t));
    }
  }
}

const saida = [];
let ok = 0, falhou = 0;
for (const p of padrao) {
  const ant = antes[p.id] || {};
  const lei = { id: p.id, nome: p.nome, num: p.num, url: p.url };
  try {
    const items = lzParse(await baixar(p.url));
    if (!items.some(i => i.k === 'a')) throw new Error('nenhum artigo encontrado');
    lei.items = items;
    lei.hash = lzHash(items);
    lei.fetched = Date.now();
    if (ant.items && ant.hash && ant.hash !== lei.hash) {
      const a = lzMapa(ant.items), b = lzMapa(items), ch = [];
      Object.keys(b).forEach(k => { if (a[k] !== b[k]) ch.push(k); });
      Object.keys(a).forEach(k => { if (!(k in b)) ch.push(k); });
      lei.mudou = { quando: Date.now(), arts: ch.slice(0, 40) };
    } else if (ant.mudou && Date.now() - ant.mudou.quando < 30 * DIA) {
      lei.mudou = ant.mudou;
    }
    ok++;
    console.log('OK   ', p.nome, items.filter(i => i.k === 'a').length, 'artigos');
  } catch (e) {
    falhou++;
    console.log('FALHA', p.nome, '-', e.message);
    if (ant.items) { Object.assign(lei, { items: ant.items, hash: ant.hash, fetched: ant.fetched, mudou: ant.mudou }); }  // mantém a versão anterior
    lei.erro = 'Não consegui atualizar agora: ' + e.message;
  }
  saida.push(lei);
  await new Promise(ok => setTimeout(ok, 800));   // gentileza com o servidor
}

fs.writeFileSync('leis.json', JSON.stringify({ gerado: new Date().toISOString(), leis: saida }));
console.log(`\nPronto: ${ok} leis atualizadas, ${falhou} com falha.`);
if (ok === 0) process.exit(1);   // nada baixou: deixa o Actions avisar por e-mail
