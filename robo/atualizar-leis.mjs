// Robô das leis: baixa as leis do Planalto e grava tudo em leis.json (na raiz do repositório).
// Roda sozinho no GitHub Actions (veja .github/workflows/leis.yml). Uso manual: node robo/atualizar-leis.mjs
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { lzTxt, lzParse, lzHash, lzMapa } from './parse.mjs';

globalThis.DOMParser = new JSDOM('').window.DOMParser;

// lista de leis = a mesma que está no index.html (LEIS_PADRAO)
const idx = ['app.html', 'index.html'].map(f => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } }).find(x => x.includes('var LEIS_PADRAO=[')) || '';
if (!idx) { console.log('ERRO: não achei LEIS_PADRAO em app.html nem index.html'); process.exit(1); }
const ini = idx.indexOf('var LEIS_PADRAO=[');
const fim = idx.indexOf('}];', ini) + 2;
const padrao = new Function('return ' + idx.slice(idx.indexOf('[', ini), fim))();

let anterior = { leis: [] };
try { anterior = JSON.parse(fs.readFileSync('leis.json', 'utf8')); } catch {}
const antes = Object.fromEntries((anterior.leis || []).map(l => [l.id, l]));

// leis a mais: as que você importou pelo botão "Importar lei do Planalto" e foram exportadas para o leis.json
// (ids que não estão em LEIS_PADRAO). O robô passa a atualizá-las todo dia, usando o endereço (url) guardado.
const idsPadrao = new Set(padrao.map(p => p.id));
const extras = (anterior.leis || []).filter(l => l && l.id && l.url && !idsPadrao.has(l.id)).map(l => ({ id: l.id, nome: l.nome, num: l.num, url: l.url }));
const lista = padrao.concat(extras);
console.log(`Leis padrão: ${padrao.length} · leis extras (importadas): ${extras.length} · total: ${lista.length}`);
const DIA = 864e5;

// o texto da lei pode trazer "Art.&nbsp;1o" ou tags entre "Art." e o número; por isso a checagem ignora entidades e tags
const TEM_ARTIGO = /Art(?:igo)?(?:\.|\s|&#?\w+;|<[^>]*>)*\d/i;

function variantes(url) {   // se um endereço falhar, tenta as variações (com/sem www, http/https)
  const v = [url, url.replace('https://www.', 'https://'), url.replace(/^https:/, 'http:')];
  return [...new Set(v)];
}

async function baixarUma(url) {
  for (let t = 1; t <= 3; t++) {
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BuscadorJV-robo)', 'Accept': 'text/html' },
        signal: AbortSignal.timeout(60000),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const h = lzTxt(await r.arrayBuffer());
      if (h.length < 3000) throw new Error('página muito curta (' + h.length + ' caracteres)');
      if (!TEM_ARTIGO.test(h)) throw new Error('página sem texto de lei (' + h.length + ' caracteres)');
      return h;
    } catch (e) {
      if (t === 3) throw e;
      await new Promise(ok => setTimeout(ok, 4000 * t));
    }
  }
}

async function baixar(url) {
  let ultimo;
  for (const u of variantes(url)) {
    try { return await baixarUma(u); } catch (e) { ultimo = e; }
  }
  throw ultimo;
}

// se o download falhar, usa o arquivo salvo à mão em robo/manual/<id>.html (página da lei salva do navegador)
async function obter(p) {
  try { return await baixar(p.url); }
  catch (e) {
    const f = 'robo/manual/' + p.id + '.html';
    if (!fs.existsSync(f)) throw e;
    console.log('     download falhou (' + e.message + '); usando o arquivo salvo ' + f);
    const b = fs.readFileSync(f);
    return lzTxt(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  }
}

const saida = [];
let ok = 0, falhou = 0;
for (const p of lista) {
  const ant = antes[p.id] || {};
  const lei = { id: p.id, nome: p.nome, num: p.num, url: p.url };
  try {
    const items = lzParse(await obter(p));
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
