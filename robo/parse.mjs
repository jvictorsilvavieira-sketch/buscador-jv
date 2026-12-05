// Gerado a partir do código do próprio site (mesmo parser que o navegador usa).
export var BOIL,HEAD,SUBL;
BOIL=/^(Presid[êe]ncia da Rep[úu]blica|Casa Civil|Subchefia|Mensagem de veto|Vig[êe]ncia|Texto compilado|Regulament|Convers[ãa]o|Vide\b|Ver tamb[ée]m|\(Vide|Publica[çc][ãa]o|Usamos cookies|Formul[áa]rio de busca)/i,
HEAD=/^(PARTE|LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|DISPOSI[ÇC][ÕO]ES)\b/i,
SUBL=/^(§|Par[áa]grafo|[IVXLC]+\s*[-–—]|[a-z]\)|\d+\s*[-–—.)])/;
function lzCp(s){return String(s==null?"":s).replace(/[\u0080-\u009f]/g,function(c){return LZCP[c.charCodeAt(0)]||""}).normalize("NFC")}var LZCP={128:"€",130:"‚",131:"ƒ",132:"„",133:"…",134:"†",135:"‡",136:"ˆ",137:"‰",138:"Š",139:"‹",140:"Œ",145:"‘",146:"’",147:"“",148:"”",149:"•",150:"–",151:"—",152:"˜",153:"™",154:"š",155:"›",156:"œ"};
function lzTxt(b){var u=new Uint8Array(b),s="";if(u.length>1&&((u[0]===255&&u[1]===254)||(u[0]===254&&u[1]===255)||(u[1]===0&&u[3]===0&&u[5]===0&&u[0]!==0)))return lzCp(new TextDecoder(u[0]===254?"utf-16be":"utf-16le").decode(u).replace(/^\ufeff/,""));try{s=new TextDecoder("utf-8",{fatal:true}).decode(b)}catch(e){s=new TextDecoder("windows-1252").decode(b)}return lzCp(s)}
function lzArtId(t){var w=/^(?:ARTIGO|Artigo)\s*(\d+)/.exec(t);if(w)return "artigo-"+w[1];var m=/^Art\.?\s*(\d+(?:\.\d+)*)\s*[º°o]?(?:-([A-Z]{1,2})(?![A-Za-zÀ-ÿ]))?/i.exec(t);return m?"art-"+m[1].replace(/\./g,"")+(m[2]?"-"+m[2].toUpperCase():""):""}
function lzParse(html){var d=new DOMParser().parseFromString(html,"text/html");d.querySelectorAll("strike,s,del,script,style").forEach(function(n){n.remove()});d.querySelectorAll("br").forEach(function(n){n.replaceWith("\u2028")});
 var ls=[].concat.apply([],[].map.call(d.querySelectorAll("p"),function(p){var t=p.textContent;return /^\s*(?:ARTIGO|Artigo)\s*\d/.test(t)?t.split("\u2028"):[t.replace(/\u2028/g," ")]}));
 if(!ls.some(function(t){return /^\s*Art\.?\s*\d/i.test(t)||/^\s*(?:ARTIGO|Artigo)\s*\d/.test(t)}))ls=(d.body.textContent||"").split(/\n+/);
 var out=[],pre=[],started=false,skip=false;
 for(var i=0;i<ls.length;i++){var t=ls[i].replace(/[\u00a0\s]+/g," ").trim();if(!t)continue;
  var isA=/^Art\.?\s*\d/i.test(t)||/^(?:ARTIGO|Artigo)\s*\d/.test(t);
  if(started&&/^(Voc[êe] é m[ãa]e|Legisla[çc][ãa]o, normativas)/.test(t))break;
  if(skip){if(isA||(HEAD.test(t)&&t.length<160))skip=false;else continue}
  if(started&&/^Bras[ií]lia,? /.test(t)){if(ls.slice(i+1).some(function(x){return /^\s*(?:ARTIGO|Artigo)\s*\d/.test(x)})){skip=true;continue}break}
  if(!started){if(isA||(HEAD.test(t)&&t.length<160)){started=true;pre.forEach(function(x){out.push({k:"e",t:x})})}else{if(!BOIL.test(t)&&t.length<700&&pre.length<6)pre.push(t);continue}}
  var last=out[out.length-1];
  if(isA){out.push({k:"a",n:lzArtId(t),t:t})}
  else if(HEAD.test(t)&&t.length<160){out.push({k:"h",t:t})}
  else if(last&&last.k==="h"&&!last.c&&!SUBL.test(t)&&t.length<140){last.t+=" — "+t;last.c=1}
  else{out.push({k:"p",t:t,l:/^(§|Par[áa]grafo)/.test(t)?1:/^[IVXLC]+\s*[-–—]/.test(t)?2:/^([a-z]\)|\d+\s*[-–—.)])/.test(t)?3:0})}}
 return out}
function lzHash(items){var h=5381,s=items.map(function(i){return i.t}).join("|");for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
function lzMapa(items){var m={},c="";items.forEach(function(i){if(i.k==="a"){c=i.n||c;m[c]=(m[c]||"")+i.t}else if(i.k==="p"&&c)m[c]+=i.t});return m}
export {lzTxt,lzArtId,lzParse,lzHash,lzMapa};
