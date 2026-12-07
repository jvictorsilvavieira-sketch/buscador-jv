// Gerado a partir do código do próprio site (mesmo parser que o navegador usa).
export var BOIL,HEAD,SUBL;
BOIL=/^(Presid[êe]ncia da Rep[úu]blica|Casa Civil|Subchefia|Mensagem de veto|Vig[êe]ncia|Texto compilado|Regulament|Convers[ãa]o|Vide\b|Ver tamb[ée]m|\(Vide|Publica[çc][ãa]o|Usamos cookies|Formul[áa]rio de busca)/i,
HEAD=/^(PARTE|LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|DISPOSI[ÇC][ÕO]ES)\b/i,
SUBL=/^(§|Par[áa]grafo|[IVXLC]+\s*[-–—]|[a-z]\)|\d+\s*[-–—.)])/;
function lzCp(s){return String(s==null?"":s).replace(/[\u0080-\u009f]/g,function(c){return LZCP[c.charCodeAt(0)]||""}).normalize("NFC")}var LZCP={128:"€",130:"‚",131:"ƒ",132:"„",133:"…",134:"†",135:"‡",136:"ˆ",137:"‰",138:"Š",139:"‹",140:"Œ",145:"‘",146:"’",147:"“",148:"”",149:"•",150:"–",151:"—",152:"˜",153:"™",154:"š",155:"›",156:"œ"};
function lzTxt(b){var u=new Uint8Array(b),s="";if(u.length>1&&((u[0]===255&&u[1]===254)||(u[0]===254&&u[1]===255)||(u[1]===0&&u[3]===0&&u[5]===0&&u[0]!==0)))return lzCp(new TextDecoder(u[0]===254?"utf-16be":"utf-16le").decode(u).replace(/^\ufeff/,""));try{s=new TextDecoder("utf-8",{fatal:true}).decode(b)}catch(e){s=new TextDecoder("windows-1252").decode(b)}return lzCp(s)}
function lzArtId(t){var w=/^(?:ARTIGO|Artigo)\s*(\d+)/.exec(t);if(w)return "artigo-"+w[1];var m=/^Art\.?\s*(\d+(?:\.\d+)*)\s*[º°o]?(?:-([A-Z]{1,2})(?![A-Za-zÀ-ÿ]))?/i.exec(t);return m?"art-"+m[1].replace(/\./g,"")+(m[2]?"-"+m[2].toUpperCase():""):""}
var LZ_ANO=/\((?:Reda[çc][ãa]o dada|Nova reda[çc][ãa]o|Inclu[ií]d[oa]|Acrescid[oa]|Alterad[oa])[^)]*\)/i;
function lzTemTexto(t){var s=t.replace(/\([^)]*\)?/g," ").replace(/Arts?\.?|§§?|Par[áa]grafo|[úu]nico|\d+(?:\.\d+)*\s*[º°o]?(?:-[A-Z]{1,2})?|\b(?:a|e|ao|aos|à)\b/gi," ").replace(/\b[IVXLC]+(?:-[A-Z]{1,2})?\b/g," ").replace(/[^A-Za-zÀ-ÿ]/g," ");return /[A-Za-zÀ-ÿ]{2,}/.test(s)}
function lzRotulo(it){if(!it||!it.t)return"";if(it.k==="a")return it.n||lzArtId(it.t);if(it.k!=="p")return"";var m=/^(§\s*\d+\s*[º°o]?(?:-[A-Z]{1,2})?|Par[áa]grafo\s+[úu]nico|[IVXLC]+(?:-[A-Z]{1,2})?(?=\s*[-–—])|[a-z](?=\))|\d+(?=\s*[-–—.)]))/.exec(it.t);return m?"p:"+m[1].toLowerCase().replace(/[\s.º°]/g,"").replace(/(\d)o/g,"$1"):""}
function lzDup(L){var lab=function(x){return x&&x.k==="a"?(x.n||lzArtId(x.t||"")):""},pre=function(t){return (t||"").replace(/^Art\.?\s*[\d.]+\s*[º°o]?(?:-[A-Z]{1,2})?\s*[-–.]?\s*/i,"").toLowerCase()},idx={},dp={},i,j,q,k,x,y,px,py,n,r=[];
 for(i=0;i<L.length;i++){y=L[i];k=lab(y);if(!k)continue;
  if(idx[k]!==undefined&&i-idx[k]<=30){j=idx[k];x=L[j];px=pre(x.t);py=pre(y.t);n=0;while(n<px.length&&n<py.length&&px[n]===py[n])n++;
   if(n>=12||/^\(?\s*vetad[oa]/i.test(px)||(LZ_ANO.test(y.t)&&!LZ_ANO.test(x.t))){for(q=j;q<i;q++){if(q>j&&L[q].k==="a")break;dp[q]=1}}}
  idx[k]=i}
 for(i=0;i<L.length;i++)if(!dp[i])r.push(L[i]);
 return r}
function lzDepura(L){if(!L||!L.length)return L;var out=[],i,it,t;
 for(i=0;i<L.length;i++){it=L[i];
  if(it&&it.t){
   t=it.t.replace(/\s*\(\s*Vig[êe]ncia\b[^()]*\)/gi,"").replace(/((?:\d{4}|\))\s*)Vig[êe]ncia(?:\s+encerrada)?\s*$/i,"$1").trim();if(t!==it.t)it.t=t;
   if((it.k==="p"||it.k==="e")&&/^\(?\s*Vig[êe]ncia(?:\s+encerrada)?\s*\)?\.?$/i.test(t))continue;
   if((it.k==="p"||it.k==="a")&&/\(\s*Revogad[oa]s?\b/i.test(t)&&(!lzTemTexto(t)||/\(\s*Revogad[oa]s?\b[^()]*\)\s*\.?\s*$/i.test(t)||/(?:Art\.?\s*[\d.]+\s*[º°o]?(?:-[A-Z]{1,2})?\.?\s*\(\s*Revogad[^()]*\)\s*)+$/i.test(t)))continue}
  out.push(it)}
 var r=[],a,b,ra;
 for(i=0;i<out.length;i++){a=out[i];b=out[i+1];
  if(b&&a.k===b.k&&(a.k==="p"||a.k==="a")&&a.t&&b.t&&LZ_ANO.test(b.t)&&!/\(\s*Revogad/i.test(a.t)){ra=lzRotulo(a);if(ra&&ra===lzRotulo(b))continue}
  r.push(a)}
 r=lzDup(r);
 if(r.length!==L.length||r.some(function(x,j){return x!==L[j]})){L.length=0;Array.prototype.push.apply(L,r)}
 return L}
function lzParse(html){var d=new DOMParser().parseFromString(html,"text/html");d.querySelectorAll("strike,s,del,script,style,[style*=\"line-through\"]").forEach(function(n){n.remove()});d.querySelectorAll("br").forEach(function(n){n.replaceWith("\u2028")});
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
 return lzDepura(out)}
function lzHash(items){var h=5381,s=items.map(function(i){return i.t}).join("|");for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
function lzMapa(items){var m={},c="";items.forEach(function(i){if(i.k==="a"){c=i.n||c;m[c]=(m[c]||"")+i.t}else if(i.k==="p"&&c)m[c]+=i.t});return m}
export {lzTxt,lzArtId,lzParse,lzHash,lzMapa,lzDepura};
